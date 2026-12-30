# coding=utf-8
"""Tests for the Phase 1 ``simple_server`` modules.

Covers FCP/FCI parsing, the file model, the file operations and card-type
detection.  No reader is needed: every card exchange is driven through a fake
transport with scripted ``(data, sw)`` responses.
"""

import json
import pathlib
import unittest

from simple_server import cards
from simple_server import commands
from simple_server import fcp
from simple_server import files


def ber(tag, value):
    """A short-form BER TLV (all test values are below 128 bytes)."""
    return bytes((tag, len(value))) + value


def fcp_template(*data_objects):
    """An FCP template (tag 62) around the given data objects."""
    return ber(0x62, b''.join(data_objects))


def fci_template(*data_objects):
    """An FCI template (tag 6F) around the given data objects/FCP template."""
    return ber(0x6F, b''.join(data_objects))


# TS 102 221 §11.1.1.4.3 file descriptors: byte 0, data coding 21, then the
# record length and record count for a record-structured file.
FD_TRANSPARENT = bytes.fromhex('4121')            # shareable, transparent EF
FD_LINEAR = bytes.fromhex('4221006E05')           # linear fixed, 110 x 5
FD_CYCLIC = bytes.fromhex('4621001E03')           # cyclic, 30 x 3
FD_BER_TLV = bytes.fromhex('3921')                # BER-TLV EF
FD_DF = bytes.fromhex('7821')                     # shareable DF

TRANSPARENT_FCP = fcp_template(ber(0x80, b'\x00\x10'),
                               ber(0x82, FD_TRANSPARENT),
                               ber(0x83, b'\x2f\xe2'))


class FakeLink(object):
    """A transport stand-in with scripted responses and a recorded APDU list.

    ``responses`` is a list of ``(data, sw)`` tuples; ``sw`` may be a hex
    string.  ``get_atr``/``reset_card`` make it usable for ``init_card``.
    """

    def __init__(self, responses=None, atr=b'\x3b\x8f\x80\x01'):
        self.responses = list(responses or [])
        self.sent = []
        self.calls = []
        self.atr = atr

    def send_apdu(self, apdu):
        self.sent.append(bytes(apdu))
        if not self.responses:
            raise AssertionError('unexpected APDU %s' % bytes(apdu).hex())
        data, sw = self.responses.pop(0)
        if isinstance(sw, str):
            sw = bytes.fromhex(sw)
        return data, sw

    def reset_card(self):
        self.calls.append('reset')

    def get_atr(self):
        return self.atr

    def sent_hex(self):
        return [apdu.hex() for apdu in self.sent]


# ---- FCP parsing ----------------------------------------------------------

class FcpTests(unittest.TestCase):
    def test_transparent_ef(self):
        info = fcp.parse_fcp(TRANSPARENT_FCP)
        self.assertEqual(info.file_size, 16)
        self.assertEqual(info.file_identifier, '2FE2')
        self.assertEqual(info.structure, 'transparent')
        self.assertTrue(info.shareable)
        self.assertIsNone(info.record_len)
        self.assertIsNone(info.num_of_rec)
        self.assertEqual(info.raw, TRANSPARENT_FCP.hex().upper())

    def test_linear_fixed_records(self):
        data = fcp_template(ber(0x80, b'\x00\x6e'),
                            ber(0x82, FD_LINEAR),
                            ber(0x83, b'\x2f\xe2'))
        info = fcp.parse_fcp(data)
        self.assertEqual(info.file_size, 110)
        self.assertEqual(info.record_len, 110)
        self.assertEqual(info.num_of_rec, 5)
        self.assertEqual(info.structure, 'linear_fixed')

    def test_cyclic_records(self):
        info = fcp.parse_fcp(fcp_template(ber(0x82, FD_CYCLIC)))
        self.assertEqual(info.structure, 'cyclic')
        self.assertEqual((info.record_len, info.num_of_rec), (30, 3))

    def test_file_descriptor_structure_bits(self):
        # TS 102 221 Table 11.5: 41 transparent, 42 linear fixed, 46 cyclic,
        # 39 BER-TLV, 78 a DF; bit b7 (0x40) is the shareable bit.
        expected = {
            0x41: ('transparent', True),
            0x42: ('linear_fixed', True),
            0x46: ('cyclic', True),
            0x39: ('ber_tlv', False),
            0x78: ('no_info', True),
            0x01: ('transparent', False),
        }
        for descriptor, (structure, shareable) in expected.items():
            info = fcp.parse_fcp(
                fcp_template(ber(0x82, bytes((descriptor, 0x21)))))
            self.assertEqual(info.structure, structure, hex(descriptor))
            self.assertEqual(info.shareable, shareable, hex(descriptor))

    def test_ber_tlv_row_needs_both_bit_groups(self):
        # b6-b4 = 111 with b3-b1 = 001 is the BER-TLV row; 0x3F (bits 111)
        # is RFU and reports no information.
        self.assertEqual(fcp.parse_fcp(
            fcp_template(ber(0x82, b'\x39\x21'))).structure, 'ber_tlv')
        self.assertEqual(fcp.parse_fcp(
            fcp_template(ber(0x82, b'\x3f\x21'))).structure, 'no_info')

    def test_fci_template_wrapping_the_fcp(self):
        data = fci_template(ber(0x62, ber(0x80, b'\x00\x10') +
                                ber(0x82, FD_TRANSPARENT)))
        info = fcp.parse_fcp(data)
        self.assertEqual(info.file_size, 16)
        self.assertEqual(info.structure, 'transparent')

    def test_fci_template_with_direct_data_objects(self):
        data = fci_template(ber(0x84, bytes.fromhex('a0000000871002')),
                            ber(0x82, FD_DF))
        info = fcp.parse_fcp(data)
        self.assertEqual(info.df_name, 'A0000000871002')
        self.assertEqual(info.structure, 'no_info')

    def test_df_name_and_file_identifier(self):
        data = fcp_template(ber(0x84, bytes.fromhex('a0000000871002')),
                            ber(0x83, b'\x7f\x10'))
        info = fcp.parse_fcp(data)
        self.assertEqual(info.df_name, 'A0000000871002')
        self.assertEqual(info.file_identifier, '7F10')

    def test_hex_string_input_and_case(self):
        text = TRANSPARENT_FCP.hex()
        self.assertEqual(fcp.parse_fcp(text).file_size, 16)
        self.assertEqual(fcp.parse_fcp(' ' + text.upper() + ' ').file_size, 16)

    def test_missing_or_malformed_fcp_never_raises(self):
        for value in (b'', '', None, 'zz', '62', b'\x62\x05\x80\x02\x00',
                      b'\x00\x01\x02'):
            info = fcp.parse_fcp(value)
            self.assertIsNone(info.file_size, value)
            self.assertIsNone(info.structure, value)
            self.assertIsNone(info.shareable, value)

    def test_truncated_value_keeps_what_was_parsed(self):
        # The descriptor is complete, then a bogus TLV is cut short.
        data = bytes.fromhex('62') + bytes((6,)) + ber(0x82, FD_TRANSPARENT) \
            + b'\x80\x02\x00'
        info = fcp.parse_fcp(data)
        self.assertEqual(info.structure, 'transparent')
        self.assertIsNone(info.file_size)

    def test_select_response_helper(self):
        self.assertEqual(fcp.fcp_from_select_response(TRANSPARENT_FCP).file_size,
                         16)


# ---- file model -----------------------------------------------------------

ENTRIES = [
    {'path': 'MF/2FE2', 'name': 'EF.ICCID', 'sym': 'MF/EF.ICCID',
     'fid': '2FE2', 'kind': 'ef', 'root': 'MF'},
    {'path': 'MF/7F10', 'name': 'DF.TELECOM', 'sym': 'MF/DF.TELECOM',
     'fid': '7F10', 'kind': 'df', 'root': 'MF'},
    {'path': 'MF/7F10/6F3A', 'name': 'EF.ADN', 'sym': 'MF/DF.TELECOM/EF.ADN',
     'fid': '6F3A', 'kind': 'ef', 'root': 'MF'},
    {'path': 'MF/7F20', 'name': 'DF.GSM', 'sym': 'MF/DF.GSM',
     'fid': '7F20', 'kind': 'df', 'root': 'MF'},
    {'path': 'MF/7F20/6F07', 'name': 'EF.IMSI', 'sym': 'MF/DF.GSM/EF.IMSI',
     'fid': '6F07', 'kind': 'ef', 'root': 'MF'},
    {'path': 'ADF.USIM', 'name': 'ADF.USIM', 'sym': 'ADF.USIM', 'fid': '',
     'kind': 'adf', 'root': 'ADF.USIM', 'aid': 'A0000000871002'},
    {'path': 'ADF.USIM/6F07', 'name': 'EF.IMSI', 'sym': 'ADF.USIM/EF.IMSI',
     'fid': '6F07', 'kind': 'ef', 'root': 'ADF.USIM'},
]


class PsTemplateTests(unittest.TestCase):
    """The FCP's PS template DO ``C6`` (TS 102 221 §11.1.1.4.10 / §9.5.2).

    ``C6`` is **mandatory** in an MF/DF/ADF FCP (Table 11.3, printed p. 89);
    its PS_DO ('90') is a bitmap over the key reference ('83') objects that
    follow it, MSB first (b8 = the first reference).  The vectors are shared
    with the PWA decoder (``frontend/tests/ps_template_vectors.json``).

    The last four vectors are the bench card's **live** ADF.USIM PS template,
    read through ``POST /api/select {"name": "ADF.USIM"}`` on 2026-11-23 (a
    read-only SELECT, no PIN attempt):
    ``90016083010183010A830181`` - ``C6 0C`` = PS_DO ``60`` plus the
    references ``01`` (PIN1), ``0A`` (ADM) and ``81`` (PIN2), so PIN1 is
    **disabled** on that card while ADM and PIN2 are enabled and an unlisted
    reference (``02``/``11``) stays unknown.

    The final three are that card's **MF** PS template (``9001C083010183010A``,
    PS_DO ``C0``: PIN1 and ADM enabled, PIN2 unlisted), read the same way on a
    card without a selectable ADF.USIM - the CHV read's MF fallback.
    """

    def vectors(self):
        path = (pathlib.Path(__file__).resolve().parents[1]
                / 'frontend' / 'tests' / 'ps_template_vectors.json')
        with open(path, encoding='utf-8') as handle:
            return json.load(handle)

    def test_the_ps_template_do_is_parsed(self):
        # A DF's FCP: C6 next to the file descriptor, as a real card sends it.
        data = fcp_template(ber(0x82, FD_DF),
                            ber(0xC6, bytes.fromhex('9001C0830101')))
        info = fcp.parse_fcp(data)
        self.assertEqual(info.ps_template, '9001C0830101')
        # An EF's FCP (Table 11.4) has no C6.
        self.assertIsNone(fcp.parse_fcp(TRANSPARENT_FCP).ps_template)

    def test_a_c6_inside_an_fci_template_reaches_the_fcp(self):
        # Some cards wrap the FCP in an FCI (6F -> 62 -> C6): the template
        # unwrapping in parse_fcp must surface the PS template too.
        data = fci_template(ber(0x62, ber(0x82, FD_DF)
                                + ber(0xC6, bytes.fromhex('9001C0830101'))))
        info = fcp.parse_fcp(data)
        self.assertEqual(info.ps_template, '9001C0830101')
        self.assertTrue(fcp.ps_reference_enabled(info.ps_template, '01'))

    def test_the_shared_vectors(self):
        for vector in self.vectors():
            with self.subTest(vector['name']):
                self.assertIs(
                    fcp.ps_reference_enabled(vector['ps_template'],
                                             vector['reference']),
                    vector['expected'])

    def test_a_reference_absent_from_the_list_is_unknown(self):
        # No printed rule exists, so it must never become "disabled".
        self.assertIsNone(fcp.ps_reference_enabled('9001C0830101', '81'))
        self.assertIsNone(fcp.ps_reference_enabled('9001C0830101', 0x81))

    def test_the_reference_forms(self):
        template = '9001C0830101'
        self.assertIs(fcp.ps_reference_enabled(template, 0x01), True)
        self.assertIs(fcp.ps_reference_enabled(template, '01'), True)
        self.assertIs(fcp.ps_reference_enabled(template, b'\x01'), True)
        self.assertIs(fcp.ps_reference_enabled(bytes.fromhex(template), '01'),
                      True)

    def test_a_malformed_template_is_unknown(self):
        for value in (None, '', b'', 'zz', '83', '9001', '9001C0'):
            with self.subTest(value=value):
                self.assertIsNone(fcp.ps_reference_enabled(value, '01'))

    def test_the_helper_is_exported(self):
        self.assertIn('ps_reference_enabled', fcp.__all__)


class FcpVectorTests(unittest.TestCase):
    """Shared FCP/FCI vectors and the server-only FCP fields.

    The vectors in ``frontend/tests/fcp_vectors.json`` are asserted by the
    PWA decoder too (``frontend/tests/fcp_vectors.test.js``): the same input,
    the same ``valid`` verdict (``not error and bool(objects)`` vs
    ``fcpDecode().ok``), template, file/record fields, top-level data objects
    and the effective SFI.  The server-only fields (``file_type``,
    ``data_coding``, ``life_cycle_state``, ``security_attr_tag``, the error
    messages) are checked below.  Citations: ETSI TS 102 221 V18.4.0
    §11.1.1.3.0/§11.1.1.4 (Tables 11.3-11.5, 11.7b); ISO/IEC 7816-4:2005
    §5.3.3 Table 11 (printed p. 19, the ``62``/``64``/``6F`` templates) and
    Table 12 (printed p. 20, the FCP DO list).
    """

    def fixture(self):
        path = (pathlib.Path(__file__).resolve().parents[1]
                / 'frontend' / 'tests' / 'fcp_vectors.json')
        with open(path, encoding='utf-8') as handle:
            return json.load(handle)

    def vectors(self):
        return self.fixture()['fcp']

    def test_the_shared_fcp_vectors(self):
        vectors = self.vectors()
        self.assertGreaterEqual(len(vectors), 40)
        for vector in vectors:
            with self.subTest(vector['name']):
                info = fcp.parse_fcp(vector['hex'])
                self.assertEqual(not info.error and bool(info.objects),
                                 vector['valid'], 'valid')
                self.assertEqual(info.template, vector['template'], 'template')
                self.assertEqual(info.file_size, vector['file_size'])
                self.assertEqual(info.total_file_size,
                                 vector['total_file_size'])
                self.assertEqual(info.record_len, vector['record_len'])
                self.assertEqual(info.num_of_rec, vector['num_records'])
                self.assertEqual(info.file_identifier, vector['file_id'])
                self.assertEqual(info.df_name, vector['df_name'])
                self.assertEqual(info.objects, vector['dos'])
                self.assertEqual({'value': info.sfi,
                                  'source': info.sfi_source},
                                 vector['sfi'])

    def test_the_shared_descriptor_vectors(self):
        # TS 102 221 V18.4.0 §11.1.1.4.3 + Table 11.5 (printed p. 91); the
        # vectors come from simtrace-analyser's TestFcpDescriptor.
        for vector in self.fixture()['descriptor']:
            with self.subTest(vector['name']):
                info = fcp.parse_fcp(fcp_template(
                    ber(0x82, bytes.fromhex(vector['hex']))))
                self.assertEqual(info.file_type, vector['file_type'])
                self.assertEqual(info.structure, vector['structure'])
                self.assertIs(info.shareable, vector['shareable'])
                self.assertEqual(info.data_coding, vector['data_coding'])
                self.assertEqual(info.record_len, vector['record_len'])
                self.assertEqual(info.num_of_rec, vector['num_records'])
                self.assertEqual(info.error, '')

    def test_the_shared_gsm_select_vectors(self):
        # TS 51 011 V4.15.0 §9.2.1 (pp. 23-26) + §9.3 (type of file, EF
        # structure); the vectors come from simtrace-analyser's TestGsmSelect.
        for vector in self.fixture()['gsm_select']:
            with self.subTest(vector['name']):
                info = fcp.parse_gsm_select(vector['hex'])
                self.assertEqual(info.form, vector['form'])
                self.assertEqual(info.type_of_file, vector['type_of_file'])
                self.assertEqual(info.file_identifier, vector['file_id'])
                self.assertEqual(info.file_size, vector['file_size'])
                self.assertEqual(info.structure, vector['structure'])
                self.assertEqual(info.record_len, vector['record_len'])
                self.assertEqual(info.num_of_rec, vector['num_records'])
                self.assertEqual(info.free_directory_memory,
                                 vector['free_directory_memory'])
                self.assertEqual(info.file_characteristics,
                                 vector['file_characteristics'])
                self.assertEqual(info.number_of_child_dfs,
                                 vector['number_of_child_dfs'])

    def test_file_descriptor_classification_table_11_5(self):
        # (descriptor byte(s), file_type, structure, shareable, data_coding)
        cases = [
            ('4121', 'working_ef', 'transparent', True, '21'),
            ('4921', 'internal_ef', 'transparent', True, '21'),
            ('3821', 'df_adf', 'no_info', False, '21'),
            ('7821', 'df_adf', 'no_info', True, '21'),
            ('3921', 'ber_tlv_ef', 'ber_tlv', False, '21'),
            ('3A21', 'rfu', 'no_info', False, '21'),
            # Table 11.5 blank rows: b6-b4 010/011/101/110 -> no file type;
            # b3-b1 011/100/101/111 -> structure no_info (the convention).
            ('1121', None, 'transparent', False, '21'),
            ('1821', None, 'no_info', False, '21'),
            ('0321', 'working_ef', 'no_info', False, '21'),
            ('0521', 'working_ef', 'no_info', False, '21'),
            ('2021', 'rfu', 'no_info', False, '21'),
            # b8 set: the whole descriptor byte is the RFU row
            ('C121', 'rfu', 'no_info', None, '21'),
            ('8021', 'rfu', 'no_info', None, '21'),
            # a 1-byte descriptor has no data coding byte
            ('41', 'working_ef', 'transparent', True, None),
            # the data coding byte is kept raw, not interpreted
            ('4138', 'working_ef', 'transparent', True, '38'),
        ]
        for descriptor, file_type, structure, shareable, coding in cases:
            with self.subTest(descriptor):
                info = fcp.parse_fcp(
                    fcp_template(ber(0x82, bytes.fromhex(descriptor))))
                self.assertEqual(info.file_type, file_type)
                self.assertEqual(info.structure, structure)
                self.assertIs(info.shareable, shareable)
                self.assertEqual(info.data_coding, coding)
                self.assertEqual(info.error, '')

    def test_life_cycle_status_table_11_7b(self):
        tokens = {
            '00': 'no_info', '01': 'creation', '03': 'initialization',
            '05': 'operational_activated', '07': 'operational_activated',
            '04': 'operational_deactivated', '06': 'operational_deactivated',
            '0C': 'termination', '0D': 'termination',
            '80': 'proprietary', '2C': 'proprietary',
            '02': 'rfu', '08': 'rfu',
        }
        for value, token in tokens.items():
            with self.subTest(value):
                info = fcp.parse_fcp(fcp_template(
                    ber(0x82, bytes.fromhex('4121')),
                    ber(0x8A, bytes.fromhex(value))))
                self.assertEqual(info.life_cycle, value)
                self.assertEqual(info.life_cycle_state, token)
        # absent, empty and multi-byte values have no state token
        info = fcp.parse_fcp(fcp_template(ber(0x82, bytes.fromhex('4121'))))
        self.assertIsNone(info.life_cycle)
        self.assertIsNone(info.life_cycle_state)
        info = fcp.parse_fcp(fcp_template(ber(0x8A, b'')))
        self.assertEqual(info.life_cycle, '')
        self.assertIsNone(info.life_cycle_state)
        info = fcp.parse_fcp(fcp_template(ber(0x8A, b'\x05\x05')))
        self.assertEqual(info.life_cycle, '0505')
        self.assertIsNone(info.life_cycle_state)

    def test_security_attribute_first_present_in_document_order(self):
        info = fcp.parse_fcp(fcp_template(
            ber(0x82, bytes.fromhex('4121')),
            ber(0x8C, b'\x01\x02'),
            ber(0x8B, b'\x2f\x06\x08')))
        self.assertEqual(info.security_attr_tag, '8C')
        self.assertEqual(info.security_attr, '0102')
        info = fcp.parse_fcp(fcp_template(
            ber(0xAB, b'\x80\x01\x03'),
            ber(0x8C, b'\x01\x02')))
        self.assertEqual((info.security_attr_tag, info.security_attr),
                         ('AB', '800103'))
        info = fcp.parse_fcp(fcp_template(
            ber(0x82, bytes.fromhex('4121')),
            ber(0x8B, b'\x2f\x06\x08')))
        self.assertEqual((info.security_attr_tag, info.security_attr),
                         ('8B', '2F0608'))
        # Top-level 86/87 are ISO 7816-4 Table 12 tags, NOT TS 102 221
        # security attributes.
        info = fcp.parse_fcp(fcp_template(
            ber(0x82, bytes.fromhex('4121')),
            ber(0x86, b'\x01'), ber(0x87, b'\x00')))
        self.assertIsNone(info.security_attr_tag)
        self.assertIsNone(info.security_attr)

    def test_objects_keep_unknown_and_iso_only_tags(self):
        info = fcp.parse_fcp(fcp_template(
            ber(0x80, b'\x00\x0a'),
            ber(0x85, b'\x20'),
            ber(0x86, b'\x01'),
            ber(0x87, b'\x00'),
            ber(0x8D, b'\xaa\xbb'),
            ber(0x8E, b'\x01'),
            ber(0xA0, b'\x01\x02'),
            ber(0xC0, b'\x7f'),
            # a duplicate: the first occurrence wins (as in values)
            ber(0x80, b'\x00\x09')))
        self.assertEqual(info.file_size, 10)
        self.assertEqual(info.objects, {
            '80': '000A', '85': '20', '86': '01', '87': '00',
            '8D': 'AABB', '8E': '01', 'A0': '0102', 'C0': '7F',
        })
        # A5/C6 children are diagnostics, not top-level objects
        info = fcp.parse_fcp(fcp_template(
            ber(0x82, bytes.fromhex('4121')),
            ber(0xA5, bytes.fromhex('8503000000')),
            ber(0xC6, bytes.fromhex('9001C0830101'))))
        self.assertEqual(info.objects, {
            '82': '4121', 'A5': '8503000000', 'C6': '9001C0830101',
        })
        self.assertEqual(info.ps_template, '9001C0830101')

    def test_error_messages_name_the_problem(self):
        info = fcp.parse_fcp('6216800200098202412183026F078A0105880110')
        self.assertEqual(info.error,
                         'TLV 62 declares 22 bytes, only 18 available')
        self.assertEqual(info.file_size, 9)
        info = fcp.parse_fcp('62088002000982054121')
        self.assertEqual(info.error,
                         'TLV 82 declares 5 bytes, only 2 available')
        self.assertEqual(info.file_size, 9)
        self.assertIsNone(info.structure)
        info = fcp.parse_fcp('6281')
        self.assertEqual(info.error, 'TLV 62 has a truncated length field')
        self.assertIsNone(info.template)
        self.assertEqual(info.objects, {})
        info = fcp.parse_fcp('6280')
        self.assertEqual(info.error, 'Invalid length form in TLV 62')
        info = fcp.parse_fcp(
            '6212800200098202412183026F078A0105880110FF')
        self.assertEqual(info.error, 'Trailing data after TLV 62')
        self.assertEqual(info.file_identifier, '6F07')
        # A5/C6 child diagnostics name their container
        info = fcp.parse_fcp('620A82024121A50488050102')
        self.assertEqual(
            info.error, 'In A5: TLV 88 declares 5 bytes, only 2 available')
        info = fcp.parse_fcp('620C82024121C606830501020304')
        self.assertEqual(
            info.error, 'In C6: TLV 83 declares 5 bytes, only 4 available')

    def test_a5_wrapper_heuristic_still_works(self):
        # No known FCP DO at the top level, only an A5 carrying them.
        info = fcp.parse_fcp('620AA5088202412183026F07')
        self.assertEqual(info.template, '62')
        self.assertEqual(info.error, '')
        self.assertEqual(info.file_identifier, '6F07')
        self.assertEqual(info.structure, 'transparent')
        self.assertEqual(info.objects, {'82': '4121', '83': '6F07'})
        self.assertEqual((info.sfi, info.sfi_source), ('07', 'derived'))

    def test_template_and_empty_input_states(self):
        info = fcp.parse_fcp('')
        self.assertIsNone(info.template)
        self.assertEqual(info.error, '')
        self.assertEqual(info.objects, {})
        self.assertIsNone(info.sfi)
        self.assertIsNone(info.sfi_source)
        info = fcp.parse_fcp(b'')
        self.assertEqual(info.error, '')
        self.assertIsNone(info.sfi_source)
        # invalid input (odd/non-hex strings, None, non-str/bytes) yields an
        # all-empty Fcp with a non-empty error, never an exception
        for value in ('6204zz', '620', 'zz', None, 123, [1, 2]):
            with self.subTest(value=value):
                info = fcp.parse_fcp(value)
                self.assertEqual(info.error, 'Invalid FCP data')
                self.assertEqual(info.raw, '')
                self.assertIsNone(info.template)
                self.assertEqual(info.objects, {})
                self.assertIsNone(info.sfi)
                self.assertIsNone(info.sfi_source)
        # a bare data-object list parses the fields but is not an FCP template
        info = fcp.parse_fcp('80020009')
        self.assertIsNone(info.template)
        self.assertEqual(info.file_size, 9)
        self.assertEqual((info.sfi, info.sfi_source), (None, 'unknown'))
        # a 6F wrapper without a 62 child parses the DOs with template 6F
        info = fcp.parse_fcp('6F0B8202412183026F078A0105')
        self.assertEqual(info.template, '6F')
        self.assertEqual(info.file_identifier, '6F07')
        self.assertEqual((info.sfi, info.sfi_source), (None, 'unknown'))

    def test_parse_gsm_select_new_fields(self):
        for data in (GsmSelectTests.ICCID, GsmSelectTests.ARR, '0000'):
            with self.subTest(data):
                info = fcp.parse_gsm_select(data)
                self.assertEqual(info.form, 'gsm')
                self.assertIsNone(info.template)
                self.assertIsNone(info.sfi)
                self.assertEqual(info.sfi_source, 'not_supported')
                self.assertIsNone(info.file_type)
                self.assertIsNone(info.data_coding)
                self.assertIsNone(info.total_file_size)
                self.assertIsNone(info.life_cycle)
                self.assertIsNone(info.life_cycle_state)
                self.assertIsNone(info.security_attr_tag)
                self.assertIsNone(info.security_attr)
                self.assertEqual(info.objects, {})
                self.assertEqual(info.error, '')
                self.assertIsNone(info.free_directory_memory)
                self.assertIsNone(info.file_characteristics)
                self.assertIsNone(info.number_of_child_dfs)
        # a BER answer still delegates to parse_fcp
        info = fcp.parse_gsm_select(TRANSPARENT_FCP)
        self.assertEqual(info.form, 'ber')
        self.assertEqual(info.template, '62')
        self.assertEqual(info.file_size, 16)
        self.assertIsNone(info.type_of_file)
        # TS 102 221 FCP: descriptor 41 21 is an EF, FID 2FE2 -> 0x02 derived
        self.assertEqual((info.sfi, info.sfi_source), ('02', 'derived'))

    def test_an_unknown_type_of_file_keeps_only_the_header_fields(self):
        # TS 51 011 §9.3: 00 RFU, 01 MF, 02 DF, 04 EF; 03 is undefined.
        raw = bytearray.fromhex(GsmSelectTests.ARR)
        raw[6] = 0x03
        info = fcp.parse_gsm_select(bytes(raw))
        self.assertEqual(info.form, 'gsm')
        self.assertEqual(info.file_identifier, '2F06')
        self.assertIsNone(info.type_of_file)
        self.assertIsNone(info.file_size)
        self.assertIsNone(info.structure)
        self.assertIsNone(info.record_len)
        self.assertIsNone(info.num_of_rec)
        self.assertIsNone(info.free_directory_memory)
        self.assertIsNone(info.file_characteristics)
        self.assertIsNone(info.number_of_child_dfs)


class GsmSelectTests(unittest.TestCase):
    """The TS 51 011 §9.2.1 SELECT response data (a 2G SIM's file information).

    The vectors are the bench 2G SIM's real answers: EF.ICCID (transparent),
    EF.IMSI (transparent) and EF.ARR (linear fixed, 31 records of 76 bytes =
    2356 bytes).
    """

    ICCID = '0000000A2FE204000F00FF01060000002F0604'
    IMSI = '000000096F07040014001401060000002F060C'
    ARR = '000009342F0604000400FF0106014C002F0601'

    def test_a_transparent_file(self):
        info = fcp.parse_gsm_select(self.ICCID)
        self.assertEqual(info.form, 'gsm')
        self.assertEqual(info.file_size, 10)
        self.assertEqual(info.file_identifier, '2FE2')
        self.assertEqual(info.type_of_file, 'EF')
        self.assertEqual(info.structure, 'transparent')
        self.assertIsNone(info.record_len)
        self.assertIsNone(info.num_of_rec)
        self.assertEqual(info.raw, self.ICCID)

    def test_a_linear_fixed_file_reports_its_record_layout(self):
        info = fcp.parse_gsm_select(self.ARR)
        self.assertEqual(info.file_size, 2356)
        self.assertEqual(info.type_of_file, 'EF')
        self.assertEqual(info.record_len, 76)
        self.assertEqual(info.num_of_rec, 31)
        self.assertEqual(info.structure, 'linear_fixed')

    def test_a_cyclic_file(self):
        # size 12, structure 03 (cyclic), record length 6 -> 2 records
        info = fcp.parse_gsm_select('0000000C6F3904000F00FF01060306')
        self.assertEqual((info.structure, info.record_len, info.num_of_rec),
                         ('cyclic', 6, 2))

    def test_a_short_response_yields_no_fields(self):
        info = fcp.parse_gsm_select('0000')
        self.assertEqual(info.form, 'gsm')
        self.assertIsNone(info.type_of_file)
        self.assertIsNone(info.file_size)
        self.assertIsNone(info.structure)

    def test_a_ber_fcp_goes_through_the_ber_parser(self):
        # Some cards answer a BER FCP even to the TS 51 011 select form.
        info = fcp.parse_gsm_select(TRANSPARENT_FCP)
        self.assertEqual(info.form, 'ber')
        self.assertEqual(info.file_size, 16)
        self.assertEqual(info.structure, 'transparent')
        self.assertEqual(info.raw, TRANSPARENT_FCP.hex().upper())


class FileModelTests(unittest.TestCase):
    def setUp(self):
        self.model = files.FileModel(ENTRIES)

    def test_resolve_by_name_fid_and_path(self):
        self.assertEqual(self.model.resolve('EF.ICCID').fid, '2FE2')
        self.assertEqual(self.model.resolve('ef.iccid').path, 'MF/2FE2')
        self.assertEqual(self.model.resolve('2FE2').name, 'EF.ICCID')
        self.assertEqual(self.model.resolve('MF/7F10/6F3A').name, 'EF.ADN')
        self.assertEqual(self.model.resolve('MF/DF.TELECOM/EF.ADN').fid,
                         '6F3A')
        self.assertEqual(self.model.resolve('A0000000871002').kind, 'adf')
        self.assertEqual(self.model.resolve('MF').kind, 'mf')

    def test_ambiguous_bare_fid_raises(self):
        with self.assertRaises(files.AmbiguousFile) as caught:
            self.model.resolve('6F07')
        self.assertEqual(len(caught.exception.candidates), 2)
        # The path disambiguates the two EF.IMSI copies.
        self.assertEqual(self.model.resolve('MF/7F20/6F07').root, 'MF')
        self.assertEqual(self.model.resolve('ADF.USIM/6F07').root, 'ADF.USIM')

    def test_ambiguous_name_raises(self):
        with self.assertRaises(files.AmbiguousFile):
            self.model.resolve('EF.IMSI')

    def test_the_structure_is_read_and_validated(self):
        model = files.FileModel([
            {'name': 'EF.X', 'fid': '1234', 'kind': 'ef', 'path': 'MF/1234',
             'structure': 'linear_fixed'},
        ])
        self.assertEqual(model.resolve('EF.X').structure, 'linear_fixed')
        # The standard entries without the field stay unknown (the card's
        # SELECT decides; the model structure is only a no-FCP fallback).
        self.assertIsNone(self.model.resolve('EF.ICCID').structure)
        with self.assertRaises(ValueError):
            files.FileModel([{'name': 'EF.Y', 'fid': '1235',
                              'structure': 'nonsense'}])

    def test_unknown_selector_raises(self):
        with self.assertRaises(files.UnknownFile):
            self.model.resolve('EF.NOPE')
        with self.assertRaises(files.UnknownFile):
            self.model.resolve_path('MF/7F10/EF.NOPE')

    def test_add_custom_marks_the_source_and_path(self):
        info = self.model.add_custom('EF.MY', '7F99', 'DF.TELECOM')
        self.assertEqual(info.source, 'custom')
        self.assertEqual(info.path, 'MF/7F10/7F99')
        self.assertEqual(info.parent, 'DF.TELECOM')
        self.assertTrue(info.parent_known)
        self.assertEqual(self.model.resolve('EF.MY').fid, '7F99')
        self.assertIn(info, self.model.children('DF.TELECOM'))

    def test_add_custom_under_an_unknown_parent_is_flagged(self):
        info = self.model.add_custom('EF.ORPHAN', '7F98', 'MF/DF.UNSEEN')
        self.assertEqual(info.source, 'custom')
        self.assertEqual(info.path, 'MF/DF.UNSEEN/7F98')
        self.assertFalse(info.parent_known)
        with self.assertRaises(files.FileModelError):
            self.model.path_chain('EF.ORPHAN')

    def test_add_custom_under_a_name_path_resolves(self):
        # 'MF/DF.TELECOM' is a mixed name/FID path, not a _by_path key: the
        # parent is resolved segment by segment, so the file is selectable.
        info = self.model.add_custom('EF.NAMED', '2F99', 'MF/DF.TELECOM')
        self.assertTrue(info.parent_known)
        self.assertEqual(info.parent, 'DF.TELECOM')
        self.assertEqual(info.path, 'MF/7F10/2F99')
        self.assertEqual(self.model.path_chain('EF.NAMED'),
                         ['3F00', '7F10', '2F99'])
        self.assertIn(info, self.model.children('DF.TELECOM'))

    def test_add_custom_under_a_fid_path_still_works(self):
        info = self.model.add_custom('EF.FIDPATH', '2F9A', 'MF/7F10')
        self.assertTrue(info.parent_known)
        self.assertEqual(info.path, 'MF/7F10/2F9A')
        self.assertEqual(self.model.path_chain('EF.FIDPATH'),
                         ['3F00', '7F10', '2F9A'])
        self.assertIn(info, self.model.children('7F10'))

    def test_a_mixed_path_naming_an_ef_is_not_a_parent(self):
        info = self.model.add_custom('EF.NOTDF', '2F9B', 'MF/EF.ICCID')
        self.assertFalse(info.parent_known)
        with self.assertRaises(files.FileModelError):
            self.model.path_chain('EF.NOTDF')

    def test_add_custom_validates_the_fid(self):
        with self.assertRaises(ValueError):
            self.model.add_custom('EF.BAD', '123', 'DF.TELECOM')
        with self.assertRaises(ValueError):
            self.model.add_custom('EF.BAD', 'ZZZZ', 'DF.TELECOM')

    def test_path_chain_for_a_nested_file(self):
        self.assertEqual(self.model.path_chain('EF.ADN'),
                         ['3F00', '7F10', '6F3A'])
        self.assertEqual(self.model.path_chain('MF/7F10/6F3A'),
                         ['3F00', '7F10', '6F3A'])

    def test_path_chain_under_an_adf_starts_with_the_aid(self):
        self.assertEqual(self.model.path_chain('ADF.USIM/6F07'),
                         ['A0000000871002', '6F07'])

    def test_path_chain_accepts_an_already_resolved_file(self):
        # The file endpoints resolve a selector once (model walk + PBR/custom
        # probe) and then need that file's chain - no second resolution, which
        # would re-raise ambiguity for a bare selector they already indexed.
        info = self.model.resolve('MF/7F10/6F3A')
        self.assertEqual(self.model.path_chain(info), ['3F00', '7F10', '6F3A'])
        adf = self.model.resolve('ADF.USIM')
        self.assertEqual(self.model.path_chain(adf), ['A0000000871002'])
        self.assertEqual(self.model.path_chain(self.model.resolve('MF')),
                         ['3F00'])

    def test_children_and_iter_all(self):
        names = [info.name for info in self.model.children('MF')]
        self.assertIn('DF.TELECOM', names)
        self.assertIn('EF.ICCID', names)
        adn = [info.name for info in self.model.children('DF.TELECOM')]
        self.assertEqual(adn, ['EF.ADN'])
        self.assertEqual(self.model.children('EF.ICCID'), [])
        self.assertEqual(len(list(self.model.iter_all())), len(ENTRIES) + 1)

    def test_from_asset_real_file(self):
        try:
            model = files.FileModel.from_asset()
        except (OSError, ValueError) as exc:
            self.skipTest('no committed asset: %s' % exc)
        self.assertEqual(model.resolve('EF.ICCID').fid, '2FE2')
        self.assertEqual(model.resolve('DF.TELECOM').fid, '7F10')
        self.assertEqual(model.resolve('MF/7F10/5F3A/4F30').fid, '4F30')
        self.assertEqual(model.path_chain('ADF.USIM/6F07')[0],
                         'A0000000871002')


# ---- file operations ------------------------------------------------------

class FileOpsTests(unittest.TestCase):
    def test_select_file_returns_the_parsed_fcp(self):
        link = FakeLink([(TRANSPARENT_FCP, '9000')])
        info = commands.FileOps(link).select_file('2fe2')
        self.assertEqual(info.file_size, 16)
        self.assertEqual(info.structure, 'transparent')
        self.assertEqual(link.sent_hex(), ['00a40004022fe200'])

    def test_select_file_not_found(self):
        for sw in ('6A82', '6A86'):
            link = FakeLink([(b'', sw)])
            with self.assertRaises(commands.FileNotFound) as caught:
                commands.FileOps(link).select_file('1234')
            self.assertEqual(caught.exception.sw, sw.lower())
            self.assertEqual(caught.exception.fid, '1234')

    def test_select_file_other_sw_raises(self):
        link = FakeLink([(b'', '6982')])
        with self.assertRaises(commands.UnexpectedStatusWord):
            commands.FileOps(link).select_file('1234')

    def test_select_file_sim_form(self):
        link = FakeLink([(b'', '9000')])
        commands.FileOps(link, cla='a0', sel_fcp=False).select_mf()
        self.assertEqual(link.sent_hex(), ['a0a40000023f0000'])

    def test_select_adf(self):
        link = FakeLink([(b'', '9000')])
        commands.FileOps(link).select_adf('A0000000871002')
        self.assertEqual(link.sent_hex(),
                         ['00a4040407a000000087100200'])

    def test_select_path_selects_each_segment(self):
        link = FakeLink([(b'', '9000'), (b'', '9000'), (b'', '9000')])
        commands.FileOps(link).select_path(['3F00', '7F10', '6F3A'])
        self.assertEqual(link.sent_hex(), [
            '00a40004023f0000',
            '00a40004027f1000',
            '00a40004026f3a00',
        ])

    def test_select_path_takes_a_slash_string(self):
        link = FakeLink([(b'', '9000'), (b'', '9000')])
        commands.FileOps(link).select_path('3F00/7F10')
        self.assertEqual(len(link.sent), 2)

    def test_read_binary_and_record_apdus(self):
        link = FakeLink([(b'\xaa\xbb', '9000'), (b'\x01\x02', '9000')])
        ops = commands.FileOps(link)
        self.assertEqual(ops.read_binary(0x10, 4), b'\xaa\xbb')
        self.assertEqual(ops.read_record(3, 2), b'\x01\x02')
        self.assertEqual(link.sent_hex(), ['00b0001004', '00b2030402'])

    def test_update_apdus(self):
        link = FakeLink([(b'', '9000'), (b'', '9000')])
        ops = commands.FileOps(link)
        self.assertEqual(ops.update_binary(0x10, 'aabb'), '9000')
        self.assertEqual(ops.update_record(3, b'\x01\x02'), '9000')
        self.assertEqual(link.sent_hex(), ['00d6001002aabb',
                                           '00dc0304020102'])

    def test_status_fcp_uses_the_cat_cla(self):
        # P2 00 = the selected DF's SELECT response data (Table 11.9); the CAT
        # status poll is CatSession.send_status (P2 0C).
        link = FakeLink([(b'', '9000')])
        commands.FileOps(link).status_fcp()
        self.assertEqual(link.sent_hex(), ['80f2000000'])
        link = FakeLink([(b'', '9000')])
        commands.FileOps(link, status_cla='a0').status_fcp()
        self.assertEqual(link.sent_hex(), ['a0f2000000'])

    def test_read_file_chunks_a_transparent_file(self):
        data = b'\xaa' * 255 + b'\xbb' * 45
        link = FakeLink([(b'\xaa' * 255, '9000'), (b'\xbb' * 45, '9000')])
        info = fcp.parse_fcp(fcp_template(ber(0x80, b'\x01\x2c'),
                                          ber(0x82, FD_TRANSPARENT)))
        payload, sw = commands.FileOps(link).read_file(info)
        self.assertEqual(payload, data)
        self.assertEqual(sw, '9000')
        self.assertEqual(link.sent_hex(), ['00b00000ff', '00b000ff2d'])

    def test_read_file_uses_the_fcp_size_and_offset(self):
        link = FakeLink([(b'\x01' * 200, '9000')])
        info = fcp.parse_fcp(fcp_template(ber(0x80, b'\x01\x2c'),
                                          ber(0x82, FD_TRANSPARENT)))
        payload, _sw = commands.FileOps(link).read_file(info, offset=100)
        self.assertEqual(len(payload), 200)
        self.assertEqual(link.sent_hex(), ['00b00064c8'])

    def test_read_file_reads_a_record_at_the_fcp_length(self):
        link = FakeLink([(b'\x01\x02\x03\x04', '9000')])
        info = fcp.parse_fcp(
            fcp_template(ber(0x82, bytes.fromhex('4221000402'))))
        payload, sw = commands.FileOps(link).read_file(info, rec=2)
        self.assertEqual(payload, b'\x01\x02\x03\x04')
        self.assertEqual(sw, '9000')
        self.assertEqual(link.sent_hex(), ['00b2020404'])

    def test_read_file_needs_a_size_or_an_explicit_length(self):
        info = fcp.parse_fcp(fcp_template(ber(0x82, FD_TRANSPARENT)))
        with self.assertRaises(ValueError):
            commands.FileOps(FakeLink([])).read_file(info)
        link = FakeLink([(b'\x99' * 4, '9000')])
        self.assertEqual(commands.FileOps(link).read_file(info, length=4)[0],
                         b'\x99' * 4)

    def test_read_file_needs_a_record_number_for_a_record_file(self):
        info = fcp.parse_fcp(fcp_template(ber(0x82, FD_LINEAR)))
        with self.assertRaises(ValueError):
            commands.FileOps(FakeLink([])).read_file(info)

    # ---- the size-agnostic read (no-FCP cards) ---------------------------

    def test_read_binary_until_end_stops_on_a_short_read(self):
        link = FakeLink([(b'\x01\x02', '9000')])
        self.assertEqual(commands.FileOps(link).read_binary_until_end(),
                         (b'\x01\x02', '9000'))
        self.assertEqual(link.sent_hex(), ['00b0000000'])

    def test_read_binary_until_end_keeps_the_6282_bytes(self):
        link = FakeLink([(b'\xaa\xbb', '6282')])
        self.assertEqual(commands.FileOps(link).read_binary_until_end(),
                         (b'\xaa\xbb', '6282'))

    def test_read_binary_until_end_stops_on_the_sim_out_of_range(self):
        link = FakeLink([(b'', '9402')])
        self.assertEqual(commands.FileOps(link).read_binary_until_end(),
                         (b'', '9402'))

    def test_read_binary_until_end_6b00_after_data_is_the_end(self):
        link = FakeLink([(b'\xaa' * 256, '9000'), (b'', '6b00')])
        data, sw = commands.FileOps(link).read_binary_until_end()
        self.assertEqual((len(data), sw), (256, '6b00'))
        self.assertEqual(link.sent_hex(), ['00b0000000', '00b0010000'])

    def test_read_binary_until_end_an_immediate_6b00_is_an_error(self):
        # 6B00 is "wrong P1-P2", not an end-of-file code: at offset 0 it is a
        # failed read, not an empty file (the spec-checker's caveat).
        link = FakeLink([(b'', '6b00')])
        with self.assertRaises(commands.UnexpectedStatusWord):
            commands.FileOps(link).read_binary_until_end()

    def test_read_binary_until_end_refuses_a_security_error(self):
        link = FakeLink([(b'', '6982')])
        with self.assertRaises(commands.UnexpectedStatusWord):
            commands.FileOps(link).read_binary_until_end()

    def test_read_binary_until_end_zero_progress_stops(self):
        link = FakeLink([(b'', '9000')])
        self.assertEqual(commands.FileOps(link).read_binary_until_end(),
                         (b'', '9000'))

    def test_read_binary_until_end_is_bounded(self):
        link = FakeLink([(b'\xaa' * 256, '9000'), (b'\xbb' * 44, '9000')])
        data, sw = commands.FileOps(link).read_binary_until_end(max_bytes=300)
        self.assertEqual((len(data), sw), (300, '9000'))
        self.assertEqual(link.sent_hex(), ['00b0000000', '00b001002c'])

    def test_read_binary_until_end_validates_its_parameters(self):
        with self.assertRaises(ValueError):
            commands.FileOps(FakeLink([])).read_binary_until_end(chunk=0)
        with self.assertRaises(ValueError):
            commands.FileOps(FakeLink([])).read_binary_until_end(max_bytes=70000)

    def test_select_file_sim_form_parses_the_gsm_information(self):
        link = FakeLink([(bytes.fromhex('0000000A2FE204000F00FF01060000'
                                        '002F0604'), '9000')])
        info = commands.FileOps(link, cla='a0', sel_fcp=False).select_file(
            '2FE2')
        self.assertEqual(link.sent_hex(), ['a0a40000022fe200'])
        self.assertEqual(info.form, 'gsm')
        self.assertEqual(info.file_size, 10)
        self.assertEqual(info.structure, 'transparent')

    def test_select_file_sim_form_parses_a_ber_answer(self):
        link = FakeLink([(TRANSPARENT_FCP, '9000')])
        info = commands.FileOps(link, cla='a0', sel_fcp=False).select_file(
            '2FE2')
        self.assertEqual(info.form, 'ber')
        self.assertEqual(info.file_size, 16)

    def test_arguments_are_validated(self):
        ops = commands.FileOps(FakeLink([]))
        with self.assertRaises(ValueError):
            ops.select_file('123')
        with self.assertRaises(ValueError):
            ops.select_file('ZZZZ')
        with self.assertRaises(ValueError):
            ops.read_binary(0, 0)
        with self.assertRaises(ValueError):
            ops.read_record(0, 4)
        with self.assertRaises(ValueError):
            ops.update_binary(0, b'')
        with self.assertRaises(ValueError):
            ops.update_binary(0, b'x' * 256)
        with self.assertRaises(ValueError):
            ops.read_binary(0x8000, 1)
        with self.assertRaises(ValueError):
            commands.FileOps(FakeLink([]), max_cmd_len=0)


# ---- card detection and init ----------------------------------------------

def uicc_script():
    """MF selectable, USIM present, ISD-R absent: a plain UICC."""
    return [(b'', '9000'), (b'', '9000'), (b'', '6A82')]


class CardDetectionTests(unittest.TestCase):
    def test_detect_uicc(self):
        link = FakeLink(uicc_script())
        card = cards.detect_card(link)
        self.assertEqual(card.kind, 'uicc')
        self.assertEqual(card.cla, '80')
        self.assertEqual(card.aids, [cards.AID_USIM])
        self.assertEqual(link.sent_hex(), [
            '00a40004023f0000',
            '00a4040407a000000087100200',
            '00a4040410a0000005591010ffffffff890000010000',
        ])

    def test_detect_euicc(self):
        link = FakeLink([(b'', '9000'), (b'', '9000'), (b'', '9000')])
        card = cards.detect_card(link)
        self.assertEqual(card.kind, 'euicc')
        self.assertEqual(card.cla, '80')
        self.assertEqual(card.aids, [cards.AID_USIM, cards.AID_ISD_R])

    def test_detect_uicc_when_only_the_iso_mf_select_works(self):
        # A UICC without a selectable USIM still answers the TS 102 221
        # SELECT MF form, so it is UICC-class (never a 2G SIM): the TS 51 011
        # DF.GSM probe is the only one that means CLA A0.
        link = FakeLink([(b'', '9000'), (b'', '6A82'), (b'', '6A82')])
        card = cards.detect_card(link)
        self.assertEqual(card.kind, 'uicc')
        self.assertEqual(card.cla, '80')
        self.assertEqual(card.aids, [])
        self.assertEqual(link.sent_hex()[0], '00a40004023f0000')

    def test_detect_sim_by_the_ts_51_011_df_gsm_probe(self):
        # A 2G SIM refuses CLA 00 and is probed with DF.GSM (7F20) - not MF,
        # which some SIMs refuse with 6999 until a DF is selected.
        link = FakeLink([(b'', '6A86'), (b'', '9000')])
        card = cards.detect_card(link)
        self.assertEqual(card.kind, 'sim')
        self.assertEqual(card.cla, 'a0')
        self.assertEqual(link.sent_hex()[1], 'a0a40000027f2000')

    def test_the_usim_aid_probe_comes_last(self):
        # An unknown-AID select poisons some 2G SIMs (6999 afterwards), so it
        # must never precede the DF.GSM probe.
        link = FakeLink([(b'', '6A86'), (b'', '6A82'), (b'', '9000'),
                         (b'', '6A82')])
        card = cards.detect_card(link)
        self.assertEqual(card.kind, 'uicc')
        self.assertEqual(card.aids, [cards.AID_USIM])
        self.assertEqual(link.sent_hex()[1], 'a0a40000027f2000')
        self.assertEqual(link.sent_hex()[2],
                         '00a4040407a000000087100200')

    def test_detect_fails_when_nothing_answers(self):
        link = FakeLink([(b'', '6A82'), (b'', '6A82'), (b'', '6A82')])
        with self.assertRaises(cards.CardError):
            cards.detect_card(link)


class CardInitTests(unittest.TestCase):
    def test_init_card_detects_and_selects_mf(self):
        link = FakeLink([(b'', '9000'), (b'', '9000'), (b'', '6A82'),
                         (b'', '9000')])
        card = cards.init_card(link)
        self.assertEqual(card.kind, 'uicc')
        self.assertEqual(card.cla, '80')
        self.assertEqual(card.atr, b'\x3b\x8f\x80\x01')
        self.assertEqual(link.calls, ['reset'])
        self.assertEqual(link.sent_hex(), [
            '00a40004023f0000',
            '00a4040407a000000087100200',
            '00a4040410a0000005591010ffffffff890000010000',
            '00a40004023f0000',
        ])

    def test_init_card_skip_init_only_connects_and_reads_the_atr(self):
        link = FakeLink([])
        card = cards.init_card(link, skip_init=True)
        self.assertEqual(card.kind, 'unknown')
        self.assertEqual(card.atr, b'\x3b\x8f\x80\x01')
        self.assertEqual(link.calls, ['reset'])
        self.assertEqual(link.sent, [])

    def test_init_card_reuses_the_sim_command_form(self):
        link = FakeLink([(b'', '6A82'), (b'', '9000'), (b'', '9000')])
        card = cards.init_card(link)
        self.assertEqual(card.kind, 'sim')
        self.assertEqual(link.sent_hex()[-1], 'a0a40000023f0000')

    def test_init_card_retries_mf_after_a_reset(self):
        # MF refused from the reset state and no SIM DF.GSM: the eUICC is
        # classified through its USIM ADF, then the post-detect MF select
        # fails and the physical-reset retry succeeds.
        link = FakeLink([(b'', '6A86'), (b'', '6A82'), (b'', '9000'),
                         (b'', '9000'), (b'', '6A82'), (b'', '9000')])
        card = cards.init_card(link)
        self.assertEqual(card.kind, 'euicc')
        # Initial reset, then the MF-retry reset.
        self.assertEqual(link.calls, ['reset', 'reset'])
        self.assertEqual(link.sent_hex()[-1], '00a40004023f0000')


if __name__ == '__main__':
    unittest.main()
