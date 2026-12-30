// Shared FCP/FCI decoder vectors (simple_server/fcp.py <-> frontend/index.html).
// Each vector feeds the PWA's fcpDecode/fcpSfiEffective and the server's
// parse_fcp (tests/test_simple_files.py) and asserts the same fields, data
// objects and effective SFI.  TS 102 221 V18.4.0 §11.1.1.4 (Table 11.5 file
// descriptor, Table 11.7b life cycle); ISO/IEC 7816-4:2005 §5.3.3 Table 11
// (printed p. 19) is the 62/64/6F interindustry template table, Table 12
// (printed p. 20) the FCP data-object list.
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const fixture = JSON.parse(fs.readFileSync(
	path.join(__dirname, 'fcp_vectors.json'), 'utf8'));
const vectors = fixture.fcp;

function extractFunc(src, name) {
	const re = new RegExp('function\\s+' + name + '\\s*\\([^)]*\\)\\s*\\{');
	const m = re.exec(src);
	if (!m) throw new Error('function ' + name + ' not found');
	let i = m.index + m[0].length - 1;
	let depth = 0;
	for (; i < src.length; i++) {
		if (src[i] === '{') depth++;
		else if (src[i] === '}') {
			depth--;
			if (depth === 0) break;
		}
	}
	return src.slice(m.index, i + 1);
}

eval(['parseBerLen', 'fcpInt', 'fcpParseTlvs', 'fcpFileDescriptor',
	'fcpLifeCycle', 'fcpSfi', 'fcpArrRef', 'fcpSeidName', 'pinKeyRefName',
	'fcpPsTemplate', 'fcpDo', 'fcpDecode', 'fcpSfiEffective']
	.map(f => extractFunc(html, f)).join('\n'));

function topDos(dec) {
	const top = {};
	for (const it of dec.items) {
		if (it.key.indexOf('/') < 0 && !(it.key in top)) top[it.key] = it.value;
	}
	return top;
}

function fieldNum(top, key) {
	if (!(key in top) || top[key] === '') return null;
	return parseInt(top[key], 16);
}

// The record layout from the file descriptor byte (TS 102 221 §11.1.1.4.3:
// mandatory for linear fixed and cyclic files only; b8=1 is the RFU row).
function recordLayout(top) {
	const v = top['82'] || '';
	if (!v) return [null, null];
	const fd = parseInt(v.substr(0, 2), 16);
	if (fd & 0x80) return [null, null];
	const cat = (fd >> 3) & 0x07;
	const st = fd & 0x07;
	if (cat === 0x07 || (st !== 2 && st !== 6)) return [null, null];
	const rl = v.length >= 8 ? (parseInt(v.substr(4, 4), 16) || null) : null;
	const nr = v.length >= 10 ? (parseInt(v.substr(8, 2), 16) || null) : null;
	return [rl, nr];
}

test('the shared FCP vector fixture is substantial', () => {
	assert.ok(vectors.length >= 40, 'the FCP fixture is too small');
	assert.ok(fixture.descriptor.length > 0, 'the descriptor fixture is empty');
	assert.ok(fixture.gsm_select.length > 0, 'the GSM SELECT fixture is empty');
});

test('fcpParseTlvs parses high-tag-number tags and keeps the caller case', () => {
	assert.deepStrictEqual(fcpParseTlvs('5F3A0100').tlvs.map(t => [t.tag, t.value]),
		[['5F3A', '00']]);
	assert.deepStrictEqual(fcpParseTlvs('BF81820100').tlvs.map(t => [t.tag, t.value]),
		[['BF818201', '']]);
	assert.strictEqual(fcpParseTlvs('bf81820100').tlvs[0].tag, 'bf818201');
	const truncated = fcpParseTlvs('BF8182');
	assert.strictEqual(truncated.tlvs.length, 0);
	assert.match(truncated.error, /Truncated at offset 0: incomplete tag/);
});

test('fcpDecode and fcpSfiEffective match the shared FCP vectors', () => {
	for (const v of vectors) {
		const d = fcpDecode(v.hex);
		const top = topDos(d);
		const [rl, nr] = recordLayout(top);
		assert.strictEqual(d.ok, v.valid, v.name + ': valid');
		assert.strictEqual(d.template, v.template, v.name + ': template');
		assert.strictEqual(fieldNum(top, '80'), v.file_size, v.name + ': file_size');
		assert.strictEqual(fieldNum(top, '81'), v.total_file_size, v.name + ': total_file_size');
		assert.strictEqual(rl, v.record_len, v.name + ': record_len');
		assert.strictEqual(nr, v.num_records, v.name + ': num_records');
		assert.strictEqual(top['83'] || null, v.file_id, v.name + ': file_id');
		assert.strictEqual(top['84'] || null, v.df_name, v.name + ': df_name');
		assert.deepStrictEqual(top, v.dos, v.name + ': top-level DOs');
		const sfi = fcpSfiEffective(v.hex, v.path || 'MF');
		const source = sfi.source === 'not-supported' ? 'not_supported' : sfi.source;
		assert.deepStrictEqual({ value: sfi.value, source: source }, v.sfi,
			v.name + ': effective SFI');
		if ('js_fd' in v)
			assert.strictEqual(fcpDo('82', top['82'] || '').decoded, v.js_fd,
				v.name + ': file descriptor text');
		if ('js_life_cycle' in v)
			assert.strictEqual(fcpDo('8A', top['8A'] || '').decoded, v.js_life_cycle,
				v.name + ': life cycle text');
	}
});

test('fcpFileDescriptor matches the shared descriptor vectors', () => {
	for (const v of fixture.descriptor) {
		if ('js_fd' in v)
			assert.strictEqual(fcpDo('82', v.hex).decoded, v.js_fd,
				v.name + ': file descriptor text');
	}
});

test('a 2G GSM SELECT answer has no SFI', () => {
	for (const v of fixture.gsm_select) {
		assert.deepStrictEqual(fcpSfiEffective(v.hex, 'MF', 'gsm'),
			{ value: null, source: 'not-supported' }, v.name + ': GSM SFI');
	}
});
