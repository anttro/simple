# coding=utf-8
"""File Control Parameters (FCP) parsing for a SELECT response.

The response data of SELECT is the FCP template (ETSI TS 102 221 V18.4.0
§11.1.1.3.0, printed p. 89): tag ``62`` (Table 11.3 for MF/DF/ADF, Table 11.4
for EF) carrying the data objects of §11.1.1.4 in document order.  The
objects this module reads:

* ``80`` File size (§11.1.1.4.1, p. 90): ≥2 bytes big-endian, allocated data
  bytes excluding structural information (transparent = body length;
  linear/cyclic = record length × records; BER-TLV = memory used by allocated
  data objects).
* ``81`` Total file size (§11.1.1.4.2, p. 90): ≥2 bytes big-endian, includes
  structural information (for a DF the contained EFs/DFs + available memory).
* ``82`` File descriptor (§11.1.1.4.3 + Table 11.5, pp. 90-91): length 02 or
  05; byte 1 is the file descriptor byte (b8=1 RFU whole byte; b8=0: b7
  shareable, b6-b4 file type, b3-b1 EF structure), byte 2 is the **data coding
  byte** which the spec says "shall not be checked nor used by the terminal" -
  kept raw, never interpreted.  Bytes 3-4 record length (big-endian) and byte 5
  record count, mandatory for linear fixed and cyclic files only.
* ``83`` File identifier (§11.1.1.4.4, p. 91), ``84`` DF name (§11.1.1.4.5).
* ``A5`` Proprietary information (§11.1.1.4.6, p. 92), a constructed DO whose
  children include ``80`` UICC characteristics (§11.1.1.4.6.1, p. 92), ``85``
  Reserved file size, ``86`` Maximum file size and ``87`` Supported system
  commands - top-level ``86``/``87`` are NOT TS 102 221 FCP objects (those are
  only ISO/IEC 7816-4:2005 Table 12 baseline meanings).
* ``8C`` Compact / ``AB`` Expanded / ``8B`` Referenced security attributes
  (§11.1.1.4.7.1-.3, pp. 97-98): exactly one of the three is allowed
  (Table 11.3/11.4 C4/C1).
* ``88`` Short file identifier (§11.1.1.4.8, p. 98): length 0 = "the SFI is
  not supported for the selected file"; length 1 = SFI in b8-b4 with b3-b1
  zero; absent = the 5 least significant bits of the file identifier.  §8.3
  "File referencing" (p. 61) defines the code as 1..30; the SFI is for an EF
  within a DF (§8.4.3, p. 64) - Table 11.4 lists ``88`` only for EF, and
  Table 11.3 MF/DF/ADF has none, so a DF/ADF FCP without ``88`` has no SFI
  (not supported) rather than deriving one from the FID.
* ``8A`` Life cycle status (§11.1.1.4.9 + Table 11.7b, pp. 98-99): length 1;
  00 no info, 01 creation, 03 initialization, b3=1 & b1=1 operational
  activated, b3=1 & b1=0 operational deactivated, b4=1 & b3=1 termination,
  b8-b5 not all 0 proprietary, any other RFU.
* ``C6`` PS template DO (§11.1.1.4.10, p. 99): mandatory in a DF/ADF FCP
  (Table 11.3), read raw here and by :func:`ps_reference_enabled`.

ISO/IEC 7816-4:2005 §5.3.3 Table 11 (printed p. 19, "Interindustry templates
for file control information") defines the templates ``62`` FCP, ``64`` FMD
(file management data) and ``6F`` FCI (FCP + FMD, optional).  Table 12
(printed p. 20) is the FCP data-object list; its top-level tags
``85``/``86``/``87``/``8D``/``8E``/``A0`` are not in TS 102 221's FCP tables,
and unknown/ISO-only tags are preserved in ``objects`` (the spec allows new
objects at the end and says the terminal shall ignore unsupported tags).  A
card may wrap the objects in ``6F`` with a ``62`` child (effective template
``62`` - other ``6F`` children are ignored for the FCP fields) or put them
directly under ``6F`` (template ``6F``, no effective SFI).

3GPP TS 51 011 V4.15.0 §9.2.1 (p. 25) / §9.3 (p. 30) is a fixed-layout GSM
file information with no SFI / ``8A`` / security-attribute DO
(:func:`parse_gsm_select`).

The parser never raises.  An empty string/bytes yields an all-empty
:class:`Fcp` with ``error == ''``; invalid input (non-hex, odd-length hex,
``None``, a non-string/non-bytes value) yields an all-empty :class:`Fcp` whose
``error`` is ``'Invalid FCP data'``.  A non-empty malformed response keeps the
partial fields and top-level data objects parsed before the problem and sets
``error`` to the first structural problem.  The module is pure and
card-free testable.
"""

from dataclasses import dataclass, field

from simple_server.tlv import ber_tlv_list, ber_tlv_scan, tag_hex

__all__ = ['Fcp', 'STRUCTURES', 'parse_fcp', 'parse_gsm_select',
           'fcp_from_select_response', 'ps_reference_enabled']

# TS 102 221 Table 11.5, structure bits b3-b1 (b6-b4 = 111 with b3-b1 = 001 is
# the BER-TLV row).  Anything else (RFU) reports 'no_info'.
STRUCTURES = ('no_info', 'transparent', 'linear_fixed', 'cyclic', 'ber_tlv')

_TAG_FILE_SIZE = 0x80
_TAG_TOTAL_FILE_SIZE = 0x81
_TAG_FILE_DESCRIPTOR = 0x82
_TAG_FILE_IDENTIFIER = 0x83
_TAG_DF_NAME = 0x84
_TAG_SFI = 0x88
_TAG_LIFE_CYCLE = 0x8A
_TAG_SEC_ATTR_REF = 0x8B
_TAG_SEC_ATTR_COMPACT = 0x8C
_TAG_SEC_ATTR_EXPANDED = 0xAB
_TAG_PROPRIETARY_INFO = 0xA5
_TAG_PIN_STATUS = 0xC6
_TAG_FCP_TEMPLATE = 0x62
_TAG_FMD_TEMPLATE = 0x64
_TAG_FCI_TEMPLATE = 0x6F
#: The PS template DO's children (TS 102 221 §11.1.1.4.10): the PS_DO ('90'),
#: the usage qualifier ('95') and a key reference ('83', repeatable).
_TAG_PS_DO = 0x90
_TAG_USAGE_QUALIFIER = 0x95
_TAG_KEY_REFERENCE = 0x83

_STRUCTURE_BY_BITS = {
    0x00: 'no_info',
    0x01: 'transparent',
    0x02: 'linear_fixed',
    0x06: 'cyclic',
}

#: The DOs the A5-wrapper heuristic looks for.  ``C6`` (the PS template) is
#: deliberately **not** here: it is a DF-level DO a regular FCP carries next to
#: ``82``, and listing it would *stop* the A5 unwrap for a wrapper that holds
#: only ``C6`` (it would count as a hit).  The decision is unchanged.
_DO_TAGS = (_TAG_FILE_SIZE, _TAG_FILE_DESCRIPTOR, _TAG_FILE_IDENTIFIER,
            _TAG_DF_NAME)

#: TS 102 221 Table 11.5 file-type classification from bits b6-b4 (with the
#: b6-b4 = 111 row split by b3-b1 in :func:`_descriptor_info`): ``010``,
#: ``011``, ``101`` and ``110`` are blank rows ("no meaning defined") and map
#: to ``None``; ``100`` is the RFU row.
_FILE_TYPE_BITS = {
    0x00: 'working_ef',
    0x01: 'internal_ef',
    0x04: 'rfu',
}

#: The three security-attribute DOs, in no priority order: the first present
#: in document order wins (TS 102 221 §11.1.1.4.7, "exactly one").
_SEC_ATTR_TAGS = (_TAG_SEC_ATTR_REF, _TAG_SEC_ATTR_COMPACT,
                  _TAG_SEC_ATTR_EXPANDED)


@dataclass
class Fcp(object):
    """The file control parameters of one SELECT/STATUS response.

    ``shareable``/``structure`` come from the file descriptor byte (Table
    11.5); ``record_len``/``num_of_rec`` are only present for a linear fixed or
    cyclic file (TS 102 221 §11.1.1.4.3: bytes 5-6 and 7 of the DO).  The
    effective SFI follows §11.1.1.4.8; an RFU descriptor does not identify a
    DF/ADF, so it keeps the lenient FID fallback (only a DF/ADF descriptor
    suppresses it).
    """

    file_size: int = None
    record_len: int = None
    num_of_rec: int = None
    df_name: str = None
    file_identifier: str = None
    shareable: bool = None
    structure: str = None
    #: The PS template DO ``C6`` value as hex (the PIN status bitmap + its key
    #: references), or ``None`` when the response has no ``C6``.  ``C6`` is
    #: **mandatory** in an MF/DF/ADF FCP (TS 102 221 §11.1.1.3.1 Table 11.3,
    #: printed p. 89: "PIN Status Template DO | 'C6' | 11.1.1.4.10 | M"); an
    #: EF's FCP (Table 11.4) has none.  :func:`ps_reference_enabled` reads it.
    ps_template: str = None
    raw: str = ''
    #: ``ber`` for a TS 102 221 FCP/FCI, ``gsm`` for the TS 51 011 §9.2.1
    #: SELECT response data of a 2G SIM (the GET RESPONSE payload).
    form: str = 'ber'
    #: The TS 51 011 §9.3 type-of-file byte (byte 7 of a GSM SELECT
    #: response): ``MF`` (``01``), ``DF`` (``02``) or ``EF`` (``04``); ``None``
    #: for a BER FCP or an RFU/unknown coding.
    type_of_file: str = None
    #: TS 51 011 §9.2.1 MF/DF response fields: bytes 3-4 total amount of
    #: unallocated memory of the directory, byte 14 file characteristics
    #: (two upper-case hex digits) and byte 15 number of direct child DFs.
    #: An MF/DF response has no file size, structure or record fields.
    free_directory_memory: int = None
    file_characteristics: str = None
    number_of_child_dfs: int = None
    #: The outer template: ``'62'`` for an FCP (including a ``6F`` FCI that
    #: wraps a ``62``), ``'64'`` for an FMD template, ``'6F'`` for a ``6F``
    #: wrapper without a ``62`` child, ``None`` for a bare data-object list
    #: (or unparseable input before the template header).
    template: str = None
    #: TS 102 221 Table 11.5 file-type classification: ``working_ef`` (b6-b4
    #: 000), ``internal_ef`` (001), ``df_adf`` (b6-b4 111 with b3-b1 000),
    #: ``ber_tlv_ef`` (111 with 001), ``rfu`` (b6-b4 100, b6-b4 111 with any
    #: other b3-b1, and any descriptor byte with b8 set - the whole-byte RFU
    #: row) or ``None`` for the blank rows b6-b4 010/011/101/110 ("no meaning
    #: defined").
    file_type: str = None
    #: The raw data coding byte of ``82`` (2 upper-case hex digits), kept
    #: uninterpreted: TS 102 221 §11.1.1.4.3 says the terminal "shall not
    #: check nor use" it.
    data_coding: str = None
    total_file_size: int = None
    #: ``8A`` raw value hex and its Table 11.7b token for a 1-byte value
    #: (``no_info`` / ``creation`` / ``initialization`` /
    #: ``operational_activated`` / ``operational_deactivated`` /
    #: ``termination`` / ``proprietary`` / ``rfu``).
    life_cycle: str = None
    life_cycle_state: str = None
    #: The first present (document order) of the top-level security attribute
    #: DOs ``8B`` / ``8C`` / ``AB`` and its raw value hex.  Top-level ``86`` /
    #: ``87`` are not TS 102 221 security attributes and are not claimed.
    security_attr_tag: str = None
    security_attr: str = None
    #: The effective short file identifier (2 upper-case hex digits) and how
    #: it was obtained: ``explicit`` (``88``), ``derived`` (the ``83`` FID's
    #: 5 low bits), ``not_supported`` (``88`` length 0, a DF/ADF FCP, or a
    #: 2G SIM's GSM answer) or ``unknown`` (malformed/out-of-range ``88``, no
    #: FID, a ``6F``/bare body, ...).  Empty input leaves both ``None``; a
    #: non-empty non-FCP body is ``unknown``.  An RFU descriptor does not
    #: identify a DF/ADF, so the ``83`` FID fallback is applied leniently;
    #: only a DF/ADF descriptor suppresses it (``not_supported``).
    sfi: str = None
    sfi_source: str = None
    #: Top-level data objects of the effective FCP body as
    #: ``{tag_hex: value_hex}`` (first occurrence wins; unknown/ISO-only tags
    #: preserved).
    objects: dict = field(default_factory=dict)
    #: The first structural parsing problem, ``''`` when the input parsed
    #: cleanly.
    error: str = ''


def _as_bytes(data):
    """Accept a hex string or a bytes-like object; returns bytes."""
    if isinstance(data, (bytes, bytearray, memoryview)):
        return bytes(data)
    if isinstance(data, str):
        return bytes.fromhex(data.strip())
    raise TypeError('FCP data must be bytes or a hex string')


def _template_parts(raw):
    """``(template, body, error)`` for the outer ``62``/``64``/``6F`` header.

    A bare data-object list (no known outer template) returns
    ``(None, raw, '')``.  An outer value longer than the available bytes is an
    error but the available bytes are still returned as the body for partial
    parsing; bytes after the template are a trailing-data error.  A ``6F``
    whose body carries a top-level ``62`` child reports template ``'62'`` with
    that child's value as the body (other ``6F`` children are ignored), like
    the PWA ``fcpDecode``.
    """
    if len(raw) < 2 or raw[0] not in (_TAG_FCP_TEMPLATE, _TAG_FMD_TEMPLATE,
                                      _TAG_FCI_TEMPLATE):
        return None, raw, ''
    outer = raw[0]
    tag_text = '%02X' % outer
    first = raw[1]
    if first < 0x80:
        length = first
        consumed = 2
    else:
        count = first & 0x7F
        if count == 0:
            return None, b'', 'Invalid length form in TLV %s' % tag_text
        if 2 + count > len(raw):
            return None, b'', 'TLV %s has a truncated length field' % tag_text
        length = int.from_bytes(raw[2:2 + count], 'big')
        consumed = 2 + count
    template = tag_text
    avail = len(raw) - consumed
    body = raw[consumed:consumed + min(length, max(avail, 0))]
    error = ''
    if length > avail:
        error = ('TLV %s declares %d bytes, only %d available'
                 % (tag_text, length, avail))
    elif consumed + length < len(raw):
        error = 'Trailing data after TLV %s' % tag_text
    if template == '6F' and body:
        inner, inner_error, _consumed = ber_tlv_scan(body)
        child = None
        for inner_tag, inner_value in inner:
            if inner_tag == _TAG_FCP_TEMPLATE:
                child = inner_value
                break
        if child is not None:
            template = '62'
            body = child
            if not error and inner_error:
                error = inner_error
    return template, body, error


def _descriptor_info(file_descriptor):
    """``(shareable, structure, file_type)`` from descriptor byte 0.

    TS 102 221 V18.4.0 Table 11.5 (printed p. 91): b8=1 is the RFU row for
    the whole byte (the remaining bits are ignored, so shareable is unknown
    and the structure is ``no_info``; ``file_type`` is ``rfu``).  With
    b8=0: b7 file accessibility (1 = shareable, mask 0x40).

    * b6-b4 file type: ``000`` Working EF, ``001`` Internal EF, ``010`` /
      ``011`` / ``101`` / ``110`` blank rows ("no meaning defined") ->
      ``file_type = None``, ``100`` RFU -> ``rfu``, ``111`` with b3-b1
      ``000`` DF or ADF (``df_adf``), with b3-b1 ``001`` BER-TLV
      (``ber_tlv_ef``), any other b3-b1 RFU.
    * b3-b1 EF structure: ``000`` no information given, ``001`` transparent,
      ``010`` linear fixed, ``011`` blank, ``100`` RFU, ``101`` blank, ``110``
      cyclic, ``111`` RFU.  The blank and RFU rows report ``no_info`` (the
      existing convention; callers map it to their "no information given"
      label).
    """
    if not file_descriptor:
        return None, None, None
    byte = file_descriptor[0]
    if byte & 0x80:
        return None, 'no_info', 'rfu'
    shareable = bool(byte & 0x40)
    category = (byte >> 3) & 0x07
    bits = byte & 0x07
    if category == 0x07:
        structure = 'ber_tlv' if bits == 0x01 else 'no_info'
        file_type = ('df_adf' if bits == 0x00 else
                     'ber_tlv_ef' if bits == 0x01 else 'rfu')
    else:
        structure = _STRUCTURE_BY_BITS.get(bits, 'no_info')
        file_type = _FILE_TYPE_BITS.get(category)
    return shareable, structure, file_type


def _life_cycle_state(byte):
    """The Table 11.7b (pp. 98-99) token of a 1-byte life cycle status."""
    # Table 11.7b: b8-b5 not all 0 is proprietary (checked first); the state
    # rows all keep b8-b5 clear.
    if byte & 0xF0:
        return 'proprietary'
    if byte == 0x00:
        return 'no_info'
    if byte == 0x01:
        return 'creation'
    if byte == 0x03:
        return 'initialization'
    if (byte & 0x0C) == 0x0C:
        return 'termination'
    if (byte & 0x05) == 0x05:
        return 'operational_activated'
    if (byte & 0x05) == 0x04:
        return 'operational_deactivated'
    return 'rfu'


def _effective_sfi(template, dos, file_type):
    """``(sfi, sfi_source)`` for a parsed FCP body (TS 102 221 §11.1.1.4.8).

    Only an effective FCP template (``62``/``64``) has an SFI; a ``6F``
    wrapper without a ``62`` child and a bare DO list are not FCPs (unknown).
    With a template: a present ``88`` wins - length 0 is "not supported",
    length 1 needs b8-b4 in 1..30 with b3-b1 zero, anything else is unknown.
    Without ``88``: a DF/ADF descriptor has no SFI (Table 11.3 lists no ``88``
    for MF/DF/ADF; §8.4.3 scopes the SFI to an EF within a DF) -> not
    supported; otherwise the 2-byte ``83`` FID's 5 least significant bits
    (§11.1.1.4.8) give a value in 1..30 (§8.3) or the state is unknown.

    An RFU descriptor does not identify a DF/ADF, so the FID fallback is
    applied leniently there; only a DF/ADF descriptor suppresses it.  The
    server has no rule-path FID fallback: with no ``83`` and no ``88`` the
    state is ``unknown`` (the PWA may fall back to the rule path's FID).
    """
    if template not in ('62', '64'):
        return None, 'unknown'
    for tag, value in dos:
        if tag == _TAG_SFI:
            if not value:
                return None, 'not_supported'
            if len(value) == 1:
                code = value[0]
                if (code & 0x07) == 0 and 1 <= (code >> 3) <= 30:
                    return '%02X' % (code >> 3), 'explicit'
            return None, 'unknown'
    if file_type == 'df_adf':
        return None, 'not_supported'
    for tag, value in dos:
        if tag == _TAG_FILE_IDENTIFIER:
            if len(value) == 2:
                code = int.from_bytes(value, 'big') & 0x1F
                if 1 <= code <= 30:
                    return '%02X' % code, 'derived'
            return None, 'unknown'
    return None, 'unknown'


def parse_fcp(data):
    """Parse an FCP (``62``), FMD (``64``) or FCI (``6F``) response.

    ``data`` is the full response data (hex string or bytes).  The ``62``,
    ``64`` and ``6F`` templates are accepted, and FCI children may sit under
    the FCP template or directly under ``6F``.  A missing or malformed response
    never raises: the partial fields and data objects parsed before the
    problem are kept and ``error`` names the first structural problem.  Empty
    string/bytes keeps ``error == ''``; invalid data sets
    ``error == 'Invalid FCP data'``; a non-empty non-FCP (``6F`` without a
    ``62`` child or a bare DO list) parses the DOs with ``sfi_source ==
    'unknown'``.
    """
    try:
        raw = _as_bytes(data)
    except (TypeError, ValueError):
        return Fcp(error='Invalid FCP data')
    result = Fcp(raw=raw.hex().upper())
    if not raw:
        return result
    template, body, error = _template_parts(raw)
    result.template = template
    try:
        parsed, body_error, _consumed = ber_tlv_scan(body)
        if not error and body_error:
            error = body_error
        if not error:
            # Children of A5/C6 are scanned for diagnostics like the PWA
            # fcpDecode; the top-level DO list is not changed by this.
            for tag, value in parsed:
                if tag in (_TAG_PROPRIETARY_INFO, _TAG_PIN_STATUS):
                    _sub, sub_error, _sub_consumed = ber_tlv_scan(value)
                    if sub_error:
                        error = 'In %s: %s' % (tag_hex(tag), sub_error)
                        break
        dos = parsed
        if not any(tag in _DO_TAGS for tag, _value in dos):
            # Tolerate a card that wraps the objects in the proprietary
            # information DO (A5).  A real FCP always carries '82' at the top
            # level.  An A5's '80' child is UICC characteristics
            # (TS 102 221 §11.1.1.4.6.1, p. 92), never a top-level file size,
            # and the top-level SFI is '88' - so an A5's children are not the
            # known top-level _DO_TAGS.
            proprietary = None
            for tag, value in dos:
                if tag == _TAG_PROPRIETARY_INFO:
                    proprietary = value
                    break
            if proprietary is not None:
                inner = ber_tlv_list(proprietary)
                if any(tag in _DO_TAGS for tag, _value in inner):
                    dos = inner
        values = {}
        for tag, value in dos:
            values.setdefault(tag, value)
        result.objects = {tag_hex(tag): value.hex().upper()
                          for tag, value in values.items()}

        size = values.get(_TAG_FILE_SIZE)
        if size:
            result.file_size = int.from_bytes(size, 'big')
        total = values.get(_TAG_TOTAL_FILE_SIZE)
        if total:
            result.total_file_size = int.from_bytes(total, 'big')

        identifier = values.get(_TAG_FILE_IDENTIFIER)
        if identifier:
            result.file_identifier = identifier.hex().upper()

        df_name = values.get(_TAG_DF_NAME)
        if df_name:
            result.df_name = df_name.hex().upper()

        # The PS template DO (TS 102 221 §11.1.1.4.10), mandatory in an
        # MF/DF/ADF FCP (Table 11.3): the PIN enabled mask.  Kept raw; the
        # reader is :func:`ps_reference_enabled`.
        ps_template = values.get(_TAG_PIN_STATUS)
        if ps_template:
            result.ps_template = ps_template.hex().upper()

        descriptor = values.get(_TAG_FILE_DESCRIPTOR)
        result.shareable, result.structure, result.file_type = \
            _descriptor_info(descriptor)
        if descriptor is not None and len(descriptor) >= 2:
            result.data_coding = descriptor[1:2].hex().upper()
        if descriptor and result.structure in ('linear_fixed', 'cyclic'):
            if len(descriptor) >= 4:
                record_len = int.from_bytes(descriptor[2:4], 'big')
                result.record_len = record_len or None
            if len(descriptor) >= 5:
                result.num_of_rec = descriptor[4] or None

        if _TAG_LIFE_CYCLE in values:
            life_cycle = values[_TAG_LIFE_CYCLE]
            result.life_cycle = life_cycle.hex().upper()
            if len(life_cycle) == 1:
                result.life_cycle_state = _life_cycle_state(life_cycle[0])

        for tag, value in dos:
            if tag in _SEC_ATTR_TAGS:
                result.security_attr_tag = tag_hex(tag)
                result.security_attr = value.hex().upper()
                break

        result.sfi, result.sfi_source = _effective_sfi(
            template, dos, result.file_type)
    except (IndexError, ValueError):
        # A truncated/mis-framed response keeps whatever was parsed so far.
        pass
    result.error = error
    return result


def fcp_from_select_response(fcp_bytes):
    """Alias for :func:`parse_fcp` - the SELECT response is the FCP/FCI."""
    return parse_fcp(fcp_bytes)


def ps_reference_enabled(ps_template, reference):
    """Is the PIN ``reference`` enabled on a DF/ADF FCP's PS template (``C6``)?

    TS 102 221 V18.4.0 §9.5.2 (printed p. 77): "The status of a PIN that is
    used by an application for user verification is stored in the PS Template
    DO and shall be indicated in the FCP in a response to the SELECT or STATUS
    command issued at the application/DF level. … The PS_DO is followed by one
    or more key reference data objects indicated by tag '83'. … For each bit
    set to '1' the corresponding key reference (PIN) is enabled.  The PS_DO is
    coded using a bitmap list.  Bit b8 in the most significant byte corresponds
    to the first key reference indicated by tag '83' following the PS_DO.  Bits
    b7 to b1 are mapped to consecutive key references indicated by tag '83'."
    §11.1.1.4.10 (printed p. 99) makes the key reference repeatable, "each
    possibly preceded by a usage qualifier DO" (``95``), which applies to the
    reference that follows it.  ``C6`` itself is mandatory in an MF/DF/ADF FCP
    (Table 11.3, printed p. 89).

    ``ps_template`` is the ``C6`` **value** (hex or bytes, e.g.
    ``'9001C0830101'`` - the PS_DO ``90`` plus the key references), not the
    whole FCP.  ``reference`` is the key reference byte as an int (``0x01``)
    or a hex string (``'01'``).

    Returns ``True``/``False`` for a listed reference whose bit is inside the
    PS_DO, and ``None`` when the answer cannot be derived: an empty/malformed
    template, no ``90``, the reference absent from the ``83`` list, or a bit
    beyond the PS_DO bytes.  The specs print no rule for a reference missing
    from the list, so such a reference must stay "unknown" - never "disabled".
    """
    try:
        raw = _as_bytes(ps_template or b'')
    except (TypeError, ValueError):
        return None
    if not raw:
        return None
    if isinstance(reference, (bytes, bytearray, memoryview)):
        wanted = int.from_bytes(bytes(reference), 'big')
    elif isinstance(reference, str):
        try:
            wanted = int(reference.strip(), 16)
        except ValueError:
            return None
    else:
        try:
            wanted = int(reference)
        except (TypeError, ValueError):
            return None
    ps_do = None
    index = -1
    for tag, value in ber_tlv_list(raw):
        if tag == _TAG_PS_DO:
            # The first PS_DO is the bitmap; a second one would be malformed.
            if ps_do is None:
                ps_do = bytes(value)
            continue
        if tag == _TAG_USAGE_QUALIFIER:
            # The usage qualifier only says what the PIN is used for; the
            # enabled bit comes from the PS_DO.  It applies to the next '83'.
            continue
        if tag != _TAG_KEY_REFERENCE or not value:
            continue
        index += 1
        if int.from_bytes(bytes(value), 'big') != wanted:
            continue
        if ps_do is None:
            return None
        byte_index, bit = index >> 3, 7 - (index & 7)
        if byte_index >= len(ps_do):
            return None
        return bool((ps_do[byte_index] >> bit) & 1)
    return None


#: TS 51 011 §9.3: the type-of-file byte (byte 7 of the SELECT response
#: data): ``00`` RFU, ``01`` MF, ``02`` DF, ``04`` EF.
_GSM_TYPE_OF_FILE = {
    0x01: 'MF',
    0x02: 'DF',
    0x04: 'EF',
}

#: TS 51 011 §9.3: the EF structure codings (byte 14 of the SELECT response
#: data).  There is no BER-TLV row in a 2G SIM's list.
_GSM_STRUCTURE = {
    0x00: 'transparent',
    0x01: 'linear_fixed',
    0x03: 'cyclic',
}


def parse_gsm_select(data):
    """Parse a TS 51 011 §9.2.1 SELECT response (the 2G SIM file information).

    A 2G SIM's SELECT returns no TS 102 221 FCP; its response data is the
    GSM "file information".  Bytes 1-2 RFU, 5-6 file identifier and 7 type
    of file (TS 51 011 §9.3: ``00`` RFU, ``01`` MF, ``02`` DF, ``04`` EF) are
    common to the two layouts; byte 13 is the length of the following data.

    * **EF** response (TS 51 011 §9.2.1, p. 25): bytes 3-4 file size, 8
      detail 3, 9-11 access conditions, 12 file status, **14 structure**
      (``00`` transparent, ``01`` linear fixed, ``03`` cyclic) and **15
      record length** (mandatory for a linear fixed or cyclic EF, optional
      for a transparent one).  The record count is not in the answer: it is
      the file size divided by the record length.
    * **MF/DF** response (TS 51 011 §9.2.1, pp. 23-24): bytes 3-4 total
      amount of memory of the directory not allocated to any child DF/EF,
      **14 file characteristics** and **15 number of DFs which are direct
      children** of the current directory (bytes 1-22 are mandatory).  There
      is no file size, structure or record length in this layout.

    Bytes 1-14 are mandatory; a shorter answer yields all-``None`` fields
    (no exception).  An unknown type-of-file coding keeps only the header
    fields (the file identifier) - no EF or MF/DF fields are derived.

    The TS 51 011 layout has no SFI, ``8A`` life cycle or security-attribute
    DO, so the result carries ``template=None``, ``sfi=None`` and
    ``sfi_source='not_supported'`` (the BER-template fields stay empty).

    Some cards answer a BER FCP (``62``/``6F`` template) even to the TS 51
    011 select form; those go through :func:`parse_fcp` unchanged.
    """
    raw = _as_bytes(data)
    if len(raw) >= 2 and raw[0] in (_TAG_FCP_TEMPLATE, _TAG_FCI_TEMPLATE):
        return parse_fcp(raw)
    result = Fcp(raw=raw.hex().upper(), form='gsm')
    # TS 51 011 has no SFI / life cycle / security-attribute DO: the fixed
    # GSM file information has no SFI concept.
    result.sfi_source = 'not_supported'
    if len(raw) < 14:
        return result
    result.file_identifier = raw[4:6].hex().upper()
    result.type_of_file = _GSM_TYPE_OF_FILE.get(raw[6])
    if result.type_of_file in ('MF', 'DF'):
        result.free_directory_memory = int.from_bytes(raw[2:4], 'big')
        result.file_characteristics = '%02X' % raw[13]
        if len(raw) >= 15:
            result.number_of_child_dfs = raw[14]
        return result
    if result.type_of_file == 'EF':
        result.file_size = int.from_bytes(raw[2:4], 'big')
        result.structure = _GSM_STRUCTURE.get(raw[13])
        if result.structure in ('linear_fixed', 'cyclic') and len(raw) >= 15:
            result.record_len = raw[14] or None
        if result.record_len:
            result.num_of_rec = result.file_size // result.record_len
    return result
