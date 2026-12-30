const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

function extractFunc(src, name, asyncFn) {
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
	return (asyncFn ? 'async ' : '') + src.slice(m.index, i + 1);
}

const FNS = ['profilerNormHex', 'profilerNormHexStrict', 'profilerMatch', 'profilerMatchMin', 'profilerMaskPrefix4', 'profilerFileFields', 'profilerContentKindForFileType', 'profilerEmptyRecordContent', 'profilerValidateProfile', 'profilerCustomNameForPath', 'pysimCustomNormPath', 'profilerUpdateRulePath', 'profilerResultAspects', 'profilerAspectSummary', 'profilerNumRanges', 'profilerMatchedRecordsText', 'profilerCloneName', 'profilerClone', 'profilerNewId', 'esc', 'escHtml', 'profilerRawDataCheck', 'profilerRenderReport', 'parseBerLen', 'parseTlvList', 'fcpInt', 'fcpParseTlvs', 'fcpFileDescriptor', 'fcpLifeCycle', 'fcpSfi', 'fcpDo', 'fcpDecode',
	'fcpArrRef', 'fcpSeidName', 'fcpArrRules', 'fcpArrRefFromFci', 'fcpSfiEffective', 'profilerSfiRuleValue', 'profilerSfiUnknownInfo', 'profilerSfiUnknownText', 'profilerDfChain', 'profilerArrCopyKey', 'profilerArrRefRaw', 'profilerArrRuleIsRw', 'profilerArrCapture', 'profilerArrReasonText', 'profilerUpdateRuleSfi', 'profilerCanonPath', 'profilerPresentPaths', 'profilerCollectRuleStats', 'profilerScanStats', 'profilerCreateSummaryHtml', 'profilerCreateListsHtml', 'profilerIssueBlocksHtml', 'profilerServicesErrorNote', 'profilerCreateSnapshotSummaryHtml', 'profilerCreateRender', 'profilerCreateOpenEditor', 'profilerCreateClose', 'profilerExtraFilesHtml', 'profilerHealthIssueCount', 'profilerHealthHtml', 'profilerBulkToolbarHtml', 'profilerBulkSelectAll', 'profilerBulkContents', 'profilerBulkAccess', 'profilerRuleSelect', 'profilerDeleteRule', 'fcpWithoutArrRef', 'fcpArrSplitTop', 'fcpArrKeyRefFromName', 'fcpArrKeyRefOptions', 'fcpArrScParse', 'fcpArrScEncode', 'fcpArrRuleParse', 'fcpArrRuleEncode', 'fcpArrRuleOps', 'fcpArrRuleOpCovered', 'fcpArrRuleSatisfied', 'fcpArrRuleToggleBit', 'fcpArrRuleSetKind', 'fcpArrRuleSetSc', 'fcpArrRuleSetUq', 'fcpArrRuleAddSc', 'fcpArrRuleRemoveSc', 'profilerRenderAccessRulesEditor', 'profilerArrRuleHtml', 'profilerArrScSelect', 'profilerArrUqSelect', 'profilerArrToggleOpen', 'profilerArrShiftOpen', 'profilerAccessRulesDiffHtml', 'fcpDosFromFci', 'fcpDoName', 'profilerRenderFciDosEditor', 'profilerFciDoRowHtml', 'profilerFciDosDiffHtml', 'profilerUpdateRuleFciMode', 'profilerSnapshotArr', 'efBytes', 'efHex', 'efTlv', 'efDecArr', 'efArrAmLabel', 'efArrSc', 'efArrAmDo', 'efFidFromPath',
	'pinKeyRefName', 'fcpPsTemplate', 'fcpDiffHtml', 'profilerFciPreviewItems', 'profilerUpdateFciPreview', 'profilerUpdateRule', 'profilerFciInput', 'profilerScanToggleAll', 'profilerScanIgnoreAllState', 'swapNibbles', 'decIccid', 'profilerSnapshotIccid', 'profilerValidateSnapshot', 'filesProfilerPill', 'filesPanelsApply', 'filesSwitchSubtab', 'profilerSetView', 'profilerBackToList', 'profilerSaveProfile', 'profilerScanRefreshOptions', 'profilerLiveSource', 'profilerSnapshotSource', 'profilerVisibleResults', 'profilerRulesFromSnapshot', 'profilerExtraFileResults', 'profilerScanNameKeydown', 'profilerTimingStats', 'profilerTimingAccumulator', 'profilerFormatMs', 'profilerRenderSnapshotSummary', 'profilerSnapshotCountLabel', 'pysimFsInfoHtml', 'profilerLabelText', 'profilerResultsHeaderText', 'profilerRenderResultsView', 'profilerBuildFileRuleFromSnapshot', 'profilerSnapshotPickListHtml', 'profilerScanSetTarget'];
let code = '';
for (const f of FNS) code += extractFunc(html, f) + '\n';
code += extractFunc(html, 'profilerResolveArrRef', true) + '\n';
code += extractFunc(html, 'profilerWalkTree', true) + '\n';
code += extractFunc(html, 'profilerWalkFileSet', true) + '\n';
code += extractFunc(html, 'profilerBuildFileRule', true) + '\n';
code += extractFunc(html, 'profilerCreateOpen', true) + '\n';
code += extractFunc(html, 'profilerCreateSnapshotOpen', true) + '\n';
code += extractFunc(html, 'profilerCreateDiscard', true) + '\n';
code += extractFunc(html, 'profilerHealthCompute', true) + '\n';
code += extractFunc(html, 'profilerHealthArrRefs', true) + '\n';
code += extractFunc(html, 'profilerRunRule', true) + '\n';
code += extractFunc(html, 'profilerScanCard', true) + '\n';
code += extractFunc(html, 'profilerBuildSnapshotFile', true) + '\n';
code += extractFunc(html, 'profilerCardIccid', true) + '\n';
code += extractFunc(html, 'profilerCheck', true) + '\n';
code += extractFunc(html, 'profilerCheckSnapshot', true) + '\n';
code += extractFunc(html, 'profilerScanSnapshot', true) + '\n';
code += extractFunc(html, 'pysimArrEnsure', true) + '\n';
code += extractFunc(html, 'pysimArrResolve', true) + '\n';
code += "var _scanTarget = 'profile';\nvar _filesSub = 'files';\nvar profilerView = 'list';\nvar profilerEditId = null;\nvar snapshotViewId = null;\nvar filesHelpAnchor = null;\nvar profilerResults = null;\nvar profilerResultsHeader = null;\nvar profilerMismatchOnly = false;\n";
code += "var _pysimArrCache = null;\nvar _pysimCardSession = null;\n";
code += "var _profilerArrOpen = {};\nvar _pysimArrResolved = { session: null, byDf: {} };\nvar _profilerCreate = null;\nvar profilerRunInfo = null;\nvar profilerHealth = null;\nvar _profilerRuleSel = new Set();\nvar _profilerBulkMsg = '';\nvar _profilerSfiMsg = {};\n";
// the view-history hooks (the router lives in the page; this pure test stubs it)
code += 'globalThis.navRecord = function() {};\nglobalThis.navReplace = function() {};\n';
code += html.match(/const FILES_SUB_PANELS = \{[\s\S]*?\};/)[0] + '\n';
code += html.match(/const FILES_SUB_NAMES = \[[\s\S]*?\];/)[0] + '\n';
code += html.match(/const PROFILER_MASK_PREFIX4_FIDS = \{[\s\S]*?\n\};/)[0] + '\n';
code += html.match(/const PROFILER_ARR_RW_AM = [^;]+;/)[0].replace('const ', 'var ') + '\n';
code += html.match(/const EF_ADF_RIDS = \[[\s\S]*?\n\];/)[0].replace('const ', 'var ') + '\n';
code += html.match(/const PROFILER_FCI_MODE_LABELS = \{[\s\S]*?\n\};/)[0].replace('const ', 'var ') + '\n';
code += html.match(/const PROFILER_ARR_MODE_LABELS = \{[\s\S]*?\n\};/)[0].replace('const ', 'var ') + '\n';
code += html.match(/const PROFILER_CREATE_SNAPSHOT_INTRO = .*;/)[0].replace('const ', 'var ') + '\n';
code += html.match(/const PROFILER_CREATE_PROFILE_INTRO = .*;/)[0].replace('const ', 'var ') + '\n';
code += html.match(/const FCP_ARR_AM_BITS = \[[\s\S]*?\n\];/)[0] + '\n';
code += html.match(/const FCP_DO_KEYS = \[[\s\S]*?\n\];/)[0] + '\n';
eval(code);

test('profilerNormHex uppercases and strips non-hex', () => {
	assert.strictEqual(profilerNormHex('aabbcc'), 'AABBCC');
	assert.strictEqual(profilerNormHex(' aa bb cc '), 'AABBCC');
	assert.strictEqual(profilerNormHex('08?91?'), '08?91?');
	assert.strictEqual(profilerNormHex(''), '');
});

test('exact match requires full equality', () => {
	assert.ok(profilerMatch('exact', 'AABBCC', 'aabbcc'));
	assert.ok(!profilerMatch('exact', 'AABB', 'AABBCC'));
	assert.ok(!profilerMatch('exact', 'AABBCC', 'AABB'));
	assert.ok(!profilerMatch('exact', '', 'AABB'));
});

test('mask with ? wildcard matches per nibble', () => {
	assert.ok(profilerMatch('mask', '08?91?', '081910'));
	assert.ok(profilerMatch('mask', '08?91?', '08A91B'));
	assert.ok(!profilerMatch('mask', '08?91?', '091910'));
	assert.ok(!profilerMatch('mask', '08?91?', '0891')); // length mismatch
});

test('mask without ? is a prefix match', () => {
	assert.ok(profilerMatch('mask', '0891', '08911012345678'));
	assert.ok(profilerMatch('mask', '0891', '0891'));
	assert.ok(!profilerMatch('mask', '0891', '081910'));
	assert.ok(!profilerMatch('mask', '', '0891'));
});

test('profilerMatchMin compares the shorter overlapping portion', () => {
	// shorter expected vs longer actual -> compare prefix
	assert.ok(profilerMatchMin('exact', '1122FFFF', '1122FFFFFF'));
	assert.ok(!profilerMatchMin('exact', '1122FFFF', '1122FFAA'));
	// shorter actual vs longer expected -> compare prefix
	assert.ok(profilerMatchMin('exact', '1122FFFFFF', '1122FFFF'));
	// equal lengths behave like profilerMatch
	assert.ok(profilerMatchMin('exact', '1122FFFF', '1122FFFF'));
	assert.ok(!profilerMatchMin('exact', '1122FFFF', '1122FFEE'));
	// mask with ? over a shorter actual
	assert.ok(profilerMatchMin('mask', '08?91?AA', '081910'));
	assert.ok(!profilerMatchMin('mask', '08?91?AA', '091110'));
});

test('profilerMaskPrefix4 keeps first 4 bytes and masks the rest', () => {
	assert.strictEqual(profilerMaskPrefix4('082905911234567890'), '08290591??????????');
	assert.strictEqual(profilerMaskPrefix4('08290591'), '08290591');
	assert.strictEqual(profilerMaskPrefix4('1234'), '1234');
});

test('profilerFileFields maps file type to applicable fields', () => {
	assert.deepStrictEqual(profilerFileFields('transparent'), { size: true, records: false });
	assert.deepStrictEqual(profilerFileFields('ber_tlv'), { size: true, records: false });
	assert.deepStrictEqual(profilerFileFields('linear_fixed'), { size: false, records: true });
	assert.deepStrictEqual(profilerFileFields('cyclic'), { size: false, records: true });
	assert.deepStrictEqual(profilerFileFields('df'), { size: false, records: false });
	assert.deepStrictEqual(profilerFileFields(null), { size: true, records: true });
	assert.deepStrictEqual(profilerFileFields(''), { size: true, records: true });
});

test('profilerContentKindForFileType', () => {
	assert.strictEqual(profilerContentKindForFileType('linear_fixed'), 'record');
	assert.strictEqual(profilerContentKindForFileType('cyclic'), 'record');
	assert.strictEqual(profilerContentKindForFileType('transparent'), 'transparent');
	assert.strictEqual(profilerContentKindForFileType('ber_tlv'), 'transparent');
	assert.strictEqual(profilerContentKindForFileType('df'), 'transparent');
});

test('profilerEmptyRecordContent seeds one empty record row', () => {
	const c = profilerEmptyRecordContent('exact');
	assert.strictEqual(c.kind, 'record');
	assert.strictEqual(c.mode, 'exact');
	assert.strictEqual(c.records.length, 1);
	assert.deepStrictEqual(c.records[0], { num: 1, data: '' });
});

test('profile validation', () => {
	assert.strictEqual(profilerValidateProfile(null), 'Not an object');
	assert.strictEqual(profilerValidateProfile({ name: 'x' }), 'Missing rules array');
	assert.strictEqual(profilerValidateProfile({ name: 'x', rules: [{ type: 'ota' }] }), 'Unsupported rule type: ota');
	assert.strictEqual(profilerValidateProfile({ name: 'x', rules: [{ type: 'file' }] }), 'Rule missing path');
	assert.strictEqual(profilerValidateProfile({ name: 'x', rules: [{ type: 'file', path: 'MF/7F10/6F3A' }] }), null);
});

// --- "Profile from card" ignore list ---

function parseIgnoreFiles() {
	const raw = html.match(/const PROFILER_IGNORE_FILES = \[([\s\S]*?)\n\];/)[1];
	return [...raw.matchAll(/\{ fid: '([^']*)', name: '([^']*)'(?:, checked: (true|false))? \}/g)]
		.map(m => ({ fid: m[1], name: m[2], checked: m[3] !== 'false' }));
}

test('ignore list FIDs are well-formed and KcGPRS uses the TS 51.011 FID (6F52)', () => {
	const files = parseIgnoreFiles();
	assert.ok(files.length >= 16);
	for (const f of files) {
		assert.match(f.fid, /^[0-9A-F]{4}$/, f.name + ' has a malformed FID');
		assert.ok(f.name.startsWith('EF.'), f.fid + ' has a malformed name');
	}
	assert.strictEqual(files.find(f => f.name === 'EF.KcGPRS').fid, '6F52');
	assert.strictEqual(files.find(f => f.name === 'EF.ACC').fid, '6F78');
	assert.strictEqual(files.find(f => f.name === 'EF.EPSNSC').fid, '6FE4');
	assert.strictEqual(files.find(f => f.name === 'EF.START-HFN').fid, '6F5B');
	assert.strictEqual(files.find(f => f.name === 'EF.ARR').fid, '2F06');
});

test('ignore list checks every file by default except EF.ARR', () => {
	const files = parseIgnoreFiles();
	for (const f of files) {
		assert.strictEqual(f.checked, f.name !== 'EF.ARR', f.name + ' default-checked mismatch');
	}
});

test('ignore list has no duplicate FIDs or names', () => {
	const files = parseIgnoreFiles();
	assert.strictEqual(new Set(files.map(f => f.fid)).size, files.length);
	assert.strictEqual(new Set(files.map(f => f.name)).size, files.length);
});

function mockFetch(handlers) {
	const calls = [];
	global.pysimFetch = async (path, body) => {
		calls.push(path);
		if (handlers[path]) return handlers[path](body);
		throw new Error('unexpected fetch: ' + path);
	};
	return calls;
}

const KCGPRS_SELECT = {
	name: 'EF.KcGPRS', fid: '6F52', file_type: 'transparent',
	file_size: 9, record_len: null, num_of_rec: null, exists: true,
};

test('profilerBuildFileRule skips contents for an ignored FID', async () => {
	const calls = mockFetch({ '/api/select': () => KCGPRS_SELECT });
	const rule = await profilerBuildFileRule('MF/7F20/6F52',
		{ fid: '6f52', name: 'EF.KcGPRS' }, new Set(['6F52']), new Set(['EF.KCGPRS']));
	assert.strictEqual(rule.content, null);
	assert.strictEqual(rule.path, 'MF/7F20/6F52');
	assert.strictEqual(rule.fileType, 'transparent');
	assert.strictEqual(rule.fileSize, 9);
	assert.strictEqual(rule.name, 'EF.KcGPRS');
	assert.ok(!calls.includes('/api/read'), 'contents must not be read for ignored files');
});

test('profilerBuildFileRule skips contents when the name matches but the FID differs', async () => {
	// Regression: a KcGPRS copy at the TS 31.102 DF.GSM-ACCESS FID (4F52) must
	// still be ignored when the user checked EF.KcGPRS in the ignore list.
	const calls = mockFetch({
		'/api/select': () => ({ name: 'EF.KcGPRS', fid: '4F52', file_type: 'transparent', file_size: 9, record_len: null, num_of_rec: null, exists: true }),
	});
	const rule = await profilerBuildFileRule('MF/5F3B/4F52',
		{ fid: '4f52', name: 'EF.KcGPRS' }, new Set(['6F52']), new Set(['EF.KCGPRS']));
	assert.strictEqual(rule.content, null);
	assert.ok(!calls.includes('/api/read'), 'contents must not be read for name-matched files');
});

test('profilerBuildFileRule captures contents for non-ignored files', async () => {
	const calls = mockFetch({
		'/api/select': () => ({ name: 'EF.ADN', fid: '6F3A', file_type: 'transparent', file_size: 4, record_len: null, num_of_rec: null, exists: true }),
		'/api/read': () => ({ success: true, data: 'AABBCCDD' }),
	});
	const rule = await profilerBuildFileRule('MF/7F20/6F3A',
		{ fid: '6f3a', name: 'EF.ADN' }, new Set(['6F52']), new Set(['EF.KCGPRS']));
	assert.ok(rule.content);
	assert.strictEqual(rule.content.mode, 'exact');
	assert.strictEqual(rule.content.expected, 'AABBCCDD');
	assert.strictEqual(rule.name, 'EF.ADN');
	assert.ok(calls.includes('/api/read'));
});

test('profilerBuildFileRule takes the inferred size from the read', async () => {
	mockFetch({
		'/api/select': () => ({ name: 'EF.ICCID', fid: '2FE2', file_type: 'transparent', file_size: null, record_len: null, num_of_rec: null, fci_hex: null, exists: true }),
		'/api/read': () => ({ success: true, data: '980711090000640090F8', size_inferred: true }),
	});
	const rule = await profilerBuildFileRule('MF/2FE2',
		{ fid: '2FE2', name: 'EF.ICCID' }, new Set(), new Set());
	assert.strictEqual(rule.fileSize, 10);
	assert.strictEqual(rule.recordLen, null);
});

test('profilerBuildFileRule takes the inferred record layout from the read', async () => {
	mockFetch({
		'/api/select': () => ({ name: 'EF.ARR', fid: '2F06', file_type: 'linear_fixed', file_size: null, record_len: null, num_of_rec: null, fci_hex: null, exists: true }),
		'/api/read': () => ({ success: true, size_inferred: true, records: [
			{ num: 1, data: 'AABB' }, { num: 2, data: 'CCDD' }] }),
	});
	const rule = await profilerBuildFileRule('MF/2F06',
		{ fid: '2F06', name: 'EF.ARR' }, new Set(), new Set());
	assert.strictEqual(rule.numRecords, 2);
	assert.strictEqual(rule.recordLen, 2);
	assert.strictEqual(rule.fileSize, null);
});

test('profilerBuildFileRule keeps the select metadata over the inferred one', async () => {
	mockFetch({
		'/api/select': () => ({ name: 'EF.ICCID', fid: '2FE2', file_type: 'transparent', file_size: 10, record_len: null, num_of_rec: null, exists: true }),
		'/api/read': () => ({ success: true, data: 'AABB', size_inferred: true }),
	});
	const rule = await profilerBuildFileRule('MF/2FE2',
		{ fid: '2FE2', name: 'EF.ICCID' }, new Set(), new Set());
	assert.strictEqual(rule.fileSize, 10);
});

test('profilerBuildFileRule falls back to the select name when the child has none', async () => {
	mockFetch({ '/api/select': () => KCGPRS_SELECT });
	const rule = await profilerBuildFileRule('MF/7F20/6F52', { fid: '6F52' }, new Set(), new Set());
	assert.strictEqual(rule.name, 'EF.KcGPRS');
});

test('profilerBuildFileRule stores null when no symbolic name is known', async () => {
	mockFetch({ '/api/select': () => ({ fid: '6F3A', file_type: 'transparent', file_size: 0, exists: true }) });
	const rule = await profilerBuildFileRule('MF/7F20/6F3A', { fid: '6F3A' }, new Set(), new Set());
	assert.strictEqual(rule.name, null);
});

test('profilerCustomNameForPath resolves saved custom file names', () => {
	global.pysimCustomFiles = [
		{ path: '3F00/7F10/6F3A', fid: '6F3A', name: 'My ADN' },
		{ path: 'MF/7F20/6F7E', fid: '6F7E', name: 'My LOCI' },
	];
	assert.strictEqual(profilerCustomNameForPath('MF/7F10/6F3A'), 'My ADN');
	assert.strictEqual(profilerCustomNameForPath('MF/7F20/6F7E'), 'My LOCI');
	assert.strictEqual(profilerCustomNameForPath('MF/7F20/6F3A'), null);
	assert.strictEqual(profilerCustomNameForPath(''), null);
	assert.strictEqual(profilerCustomNameForPath(null), null);
});

test('profilerUpdateRulePath clears the scan-time name and refreshes the label', () => {
	global.pysimCustomFiles = [{ path: 'MF/7F10/6F3A', fid: '6F3A', name: 'My ADN' }];
	global.profilerDraft = { rules: [{ path: 'MF/7F20/6F3A', name: 'EF.ADN' }] };
	const span = { textContent: '' };
	const input = { parentElement: { querySelector: () => span } };
	profilerUpdateRulePath(0, 'MF/7F10/6F3A', input);
	assert.strictEqual(global.profilerDraft.rules[0].path, 'MF/7F10/6F3A');
	assert.strictEqual(global.profilerDraft.rules[0].name, null);
	assert.strictEqual(span.textContent, 'My ADN');
	profilerUpdateRulePath(0, 'MF/7F10/6FB1', input);
	assert.strictEqual(span.textContent, '');
	global.profilerDraft = null;
	profilerUpdateRulePath(0, 'x', input);
});

test('profilerBuildFileRule still ignores when ignoreNames is omitted (back-compat)', async () => {
	const calls = mockFetch({ '/api/select': () => KCGPRS_SELECT });
	const rule = await profilerBuildFileRule('MF/7F20/6F52',
		{ fid: '6F52', name: 'EF.KcGPRS' }, new Set(['6F52']));
	assert.strictEqual(rule.content, null);
	assert.ok(!calls.includes('/api/read'));
});

// --- FCP/FCI verification modes ---

test('profilerNormHexStrict strips non-hex and drops wildcards', () => {
	assert.strictEqual(profilerNormHexStrict('62 10 82 02 40 21'), '621082024021');
	assert.strictEqual(profilerNormHexStrict('aabb?cc'), 'AABBCC');
	assert.strictEqual(profilerNormHexStrict(''), '');
});

test('profilerBuildFileRule stores fciMode and fciHex from the select response', async () => {
	mockFetch({ '/api/select': () => ({ ...KCGPRS_SELECT, fci_hex: '62 10 82 02 40 21' }) });
	const rule = await profilerBuildFileRule('MF/7F20/6F52',
		{ fid: '6F52', name: 'EF.KcGPRS' }, new Set(['6F52']), new Set(['EF.KCGPRS']), 'exact');
	assert.strictEqual(rule.fciMode, 'exact');
	assert.strictEqual(rule.fciHex, '62 10 82 02 40 21');
});

test('profilerBuildFileRule defaults fciMode to type_size and fciHex to null when unavailable', async () => {
	mockFetch({ '/api/select': () => KCGPRS_SELECT });
	const rule = await profilerBuildFileRule('MF/7F20/6F52',
		{ fid: '6F52', name: 'EF.KcGPRS' }, new Set(), new Set());
	assert.strictEqual(rule.fciMode, 'type_size');
	assert.strictEqual(rule.fciHex, null);
});

function runSelect(extra) {
	return { name: 'EF.ADN', fid: '6F3A', file_type: 'transparent', file_size: 4, record_len: null, num_of_rec: null, exists: true, ...(extra || {}) };
}

test('profilerRunRule in type mode skips size checks', async () => {
	mockFetch({ '/api/select': () => runSelect({ file_size: 99 }) });
	const res = await profilerRunRule({ path: 'MF/7F20/6F3A', fileType: 'transparent', fileSize: 4, fciMode: 'type' });
	assert.strictEqual(res.status, 'pass');
	assert.ok(!res.checks.some(c => c.label === 'fileSize'));
});

test('profilerRunRule in type_size mode checks size', async () => {
	mockFetch({ '/api/select': () => runSelect({ file_size: 99 }) });
	const res = await profilerRunRule({ path: 'MF/7F20/6F3A', fileType: 'transparent', fileSize: 4, fciMode: 'type_size' });
	assert.strictEqual(res.status, 'fail');
	assert.ok(res.checks.some(c => c.label === 'fileSize' && c.ok === false));
});

test('profilerRunRule legacy rule (no fciMode) still checks size', async () => {
	mockFetch({ '/api/select': () => runSelect({ file_size: 4 }) });
	const res = await profilerRunRule({ path: 'MF/7F20/6F3A', fileType: 'transparent', fileSize: 4 });
	assert.strictEqual(res.status, 'pass');
	assert.ok(res.checks.some(c => c.label === 'fileSize' && c.ok === true));
});

test('profilerRunRule exact FCI passes on byte-identical FCI', async () => {
	mockFetch({ '/api/select': () => runSelect({ fci_hex: '621082024021' }) });
	const res = await profilerRunRule({ path: 'MF/7F20/6F3A', fileType: 'transparent', fileSize: 4, fciMode: 'exact', fciHex: '62 10 82 02 40 21' });
	assert.strictEqual(res.status, 'pass');
	assert.ok(res.checks.some(c => c.label === 'fci' && c.ok === true));
});

test('profilerRunRule exact FCI fails on byte mismatch', async () => {
	mockFetch({ '/api/select': () => runSelect({ fci_hex: '621082024022' }) });
	const res = await profilerRunRule({ path: 'MF/7F20/6F3A', fileType: 'transparent', fileSize: 4, fciMode: 'exact', fciHex: '621082024021' });
	assert.strictEqual(res.status, 'fail');
	assert.ok(res.checks.some(c => c.label === 'fci' && c.ok === false));
});

test('profilerRunRule exact FCI fails when the live FCI is missing', async () => {
	mockFetch({ '/api/select': () => runSelect({ fci_hex: null }) });
	const res = await profilerRunRule({ path: 'MF/7F20/6F3A', fileType: 'transparent', fileSize: 4, fciMode: 'exact', fciHex: '621082024021' });
	assert.strictEqual(res.status, 'fail');
	assert.ok(res.checks.some(c => c.label === 'fci' && c.ok === false));
});

test('profilerValidateProfile accepts valid fciMode and rejects unknown', () => {
	assert.strictEqual(profilerValidateProfile({ name: 'x', rules: [{ type: 'file', path: 'MF/6F07', fciMode: 'type' }] }), null);
	assert.strictEqual(profilerValidateProfile({ name: 'x', rules: [{ type: 'file', path: 'MF/6F07', fciMode: 'type_size' }] }), null);
	assert.strictEqual(profilerValidateProfile({ name: 'x', rules: [{ type: 'file', path: 'MF/6F07', fciMode: 'exact' }] }), null);
	assert.strictEqual(profilerValidateProfile({ name: 'x', rules: [{ type: 'file', path: 'MF/6F07', fciMode: 'bogus' }] }), 'Invalid FCP/FCI mode: bogus');
});

// --- scan progress ---

test('profilerScanCard reports discovery total then per-file progress', async () => {
	const SEL = (fid, name) => ({ name, fid, file_type: 'transparent', file_size: 4, record_len: null, num_of_rec: null, exists: true });
	const tree = {
		MF: { exists: true, name: 'MF', children: [
			{ name: 'DF.GSM', fid: '7f20', isDir: true },
			{ name: 'EF.IMSI', fid: '6f07', isDir: false },
		] },
		'DF.GSM': { exists: true, name: 'DF.GSM', children: [
			{ name: 'EF.ADN', fid: '6f3a', isDir: false },
			{ name: 'EF.LOCI', fid: '6f7e', isDir: false },
		] },
	};
	global.pysimCustomFiles = [{ path: 'MF/7F10/6F3A', fid: '6F3A', name: 'My ADN' }];
	global.pysimFetch = async (path, body) => {
		if (path === '/api/tree') {
			const key = body.name === 'DF.GSM' ? 'DF.GSM' : 'MF';
			return tree[key];
		}
		if (path === '/api/select') {
			const fid = body.path.split('/').pop();
			return SEL(fid, 'EF.' + fid);
		}
		throw new Error('unexpected fetch: ' + path);
	};

	const progress = [];
	const scan = await profilerScanCard(new Set(), new Set(), 'type', (done, total, path) => {
		progress.push([done, total, path]);
	});
	const rules = scan.rules;

	assert.strictEqual(rules.length, 4);
	// initial 0/total report
	assert.deepStrictEqual(progress[0], [0, 4, '']);
	// then 1..4 with the file path, in scan order
	assert.strictEqual(progress.length, 5);
	assert.strictEqual(progress[4][0], 4);
	assert.strictEqual(progress[4][1], 4);
	const paths = progress.slice(1).map(p => p[2]);
	assert.deepStrictEqual(paths, ['MF/7F20/6F3A', 'MF/7F20/6F7E', 'MF/6F07', 'MF/7F10/6F3A']);
});

test('profilerScanCard without onProgress still works (back-compat)', async () => {
	global.pysimCustomFiles = [];
	global.pysimFetch = async (path, body) => {
		if (path === '/api/tree') return { exists: true, name: 'MF', children: [{ name: 'EF.IMSI', fid: '6f07', isDir: false }] };
		if (path === '/api/select') return { name: 'EF.IMSI', fid: '6F07', file_type: 'transparent', file_size: 9, record_len: null, num_of_rec: null, exists: true };
		throw new Error('unexpected fetch: ' + path);
	};
	const scan = await profilerScanCard(new Set(), new Set(), 'type_size');
	assert.strictEqual(scan.rules.length, 1);
});

// --- mask first 4 bytes (EF.IMSI / EF.ICCID) ---

const IMSI_SELECT = { name: 'EF.IMSI', fid: '6F07', file_type: 'transparent', file_size: 9, record_len: null, num_of_rec: null, exists: true };
const IMSI_DATA = '082905911234567890';

test('profilerBuildFileRule masks first 4 bytes when the FID is in maskFids', async () => {
	mockFetch({ '/api/select': () => IMSI_SELECT, '/api/read': () => ({ success: true, data: IMSI_DATA }) });
	const rule = await profilerBuildFileRule('MF/6F07', { fid: '6F07', name: 'EF.IMSI' }, new Set(), new Set(), 'type_size', new Set(['6F07']));
	assert.strictEqual(rule.content.mode, 'mask');
	assert.strictEqual(rule.content.expected, '08290591??????????');
});

test('profilerBuildFileRule uses exact contents when maskFids does not contain the FID', async () => {
	mockFetch({ '/api/select': () => IMSI_SELECT, '/api/read': () => ({ success: true, data: IMSI_DATA }) });
	const rule = await profilerBuildFileRule('MF/6F07', { fid: '6F07', name: 'EF.IMSI' }, new Set(), new Set(), 'type_size', new Set());
	assert.strictEqual(rule.content.mode, 'exact');
	assert.strictEqual(rule.content.expected, IMSI_DATA);
});

test('profilerBuildFileRule keeps the legacy mask default when maskFids is omitted', async () => {
	mockFetch({ '/api/select': () => IMSI_SELECT, '/api/read': () => ({ success: true, data: IMSI_DATA }) });
	const rule = await profilerBuildFileRule('MF/6F07', { fid: '6F07', name: 'EF.IMSI' }, new Set(), new Set(), 'type_size');
	assert.strictEqual(rule.content.mode, 'mask');
	assert.strictEqual(rule.content.expected, '08290591??????????');
});

test('profilerScanCard threads maskFids through to rule building', async () => {
	global.pysimCustomFiles = [];
	global.pysimFetch = async (path, body) => {
		if (path === '/api/tree') return { exists: true, name: 'MF', children: [{ name: 'EF.IMSI', fid: '6f07', isDir: false }] };
		if (path === '/api/select') return IMSI_SELECT;
		if (path === '/api/read') return { success: true, data: IMSI_DATA };
		throw new Error('unexpected fetch: ' + path);
	};
	const scan = await profilerScanCard(new Set(), new Set(), 'type_size', undefined, new Set());
	assert.strictEqual(scan.rules.length, 1);
	assert.strictEqual(scan.rules[0].content.mode, 'exact');
	assert.strictEqual(scan.rules[0].content.expected, IMSI_DATA);
});

// --- result report (aspects, summary, matching records) ---

test('profilerNumRanges compresses consecutive record numbers', () => {
	assert.strictEqual(profilerNumRanges([]), '');
	assert.strictEqual(profilerNumRanges([1]), '1');
	assert.strictEqual(profilerNumRanges([1, 2, 3, 4, 5, 7, 8, 9, 10]), '1-5, 7-10');
	assert.strictEqual(profilerNumRanges([1, 3, 5]), '1, 3, 5');
	assert.strictEqual(profilerNumRanges([7, 8, 1, 2]), '1-2, 7-8');
	assert.strictEqual(profilerNumRanges([6]), '6');
});

test('profilerMatchedRecordsText shows the count and prefixed record numbers', () => {
	global.t = s => s;
	assert.strictEqual(profilerMatchedRecordsText([8], 8), '1 of 8 (#8)');
	assert.strictEqual(profilerMatchedRecordsText([1, 2, 3, 5], 8), '4 of 8 (#1\u2013#3, #5)');
	assert.strictEqual(profilerMatchedRecordsText([1, 2, 3, 4, 5, 6, 7, 8, 10], 10),
		'9 of 10 (#1\u2013#8, #10)');
	// fallback for fixtures without a total: the count itself
	assert.strictEqual(profilerMatchedRecordsText([2, 4], undefined), '2 of 2 (#2, #4)');
	assert.strictEqual(profilerMatchedRecordsText([], 8), '');
	delete global.t;
});

test('profilerCloneName makes a unique "Copy of" name', () => {
	global.t = s => s;
	assert.strictEqual(profilerCloneName('Foobar', []), 'Copy of Foobar');
	assert.strictEqual(profilerCloneName('Foobar', ['Copy of Foobar']), 'Copy of Foobar (2)');
	assert.strictEqual(profilerCloneName('Foobar', ['Copy of Foobar', 'Copy of Foobar (2)']), 'Copy of Foobar (3)');
	assert.strictEqual(profilerCloneName('', []), 'Copy of ');
	delete global.t;
});

test('profilerClone inserts a deep copy and opens the editor on it', () => {
	global.t = s => s;
	const original = {
		id: 'orig-1', name: 'Foobar', created: '2020-01-01T00:00:00.000Z',
		rules: [{ type: 'file', path: 'MF/3F00/2FE2', fciMode: 'exact',
			content: { mode: 'exact', kind: 'transparent', expected: 'AA' } }],
	};
	global.profiles = [original, { id: 'orig-2', name: 'Other', created: '2020-01-01T00:00:00.000Z', rules: [] }];
	let saved = 0, rendered = 0, editedWith = -1;
	global.profilerSave = () => { saved++; };
	global.profilerRenderList = () => { rendered++; };
	global.profilerEdit = i => { editedWith = i; };
	try {
		profilerClone(0);
		assert.strictEqual(global.profiles.length, 3);
		const copy = global.profiles[1];
		assert.strictEqual(copy.name, 'Copy of Foobar');
		assert.notStrictEqual(copy.id, original.id);
		assert.ok(copy.created > original.created);
		assert.deepStrictEqual(copy.rules, original.rules);
		// deep copy: editing the clone's rule leaves the original untouched
		copy.rules[0].content.expected = 'BB';
		assert.strictEqual(original.rules[0].content.expected, 'AA');
		assert.strictEqual(global.profiles[2].name, 'Other');
		assert.strictEqual(saved, 1);
		assert.strictEqual(rendered, 1);
		assert.strictEqual(editedWith, 1);
		// a second clone of the same profile gets the (2) suffix
		profilerClone(0);
		assert.strictEqual(global.profiles[1].name, 'Copy of Foobar (2)');
	} finally {
		delete global.t; delete global.profiles;
		delete global.profilerSave; delete global.profilerRenderList; delete global.profilerEdit;
	}
});

test('profilerResultAspects groups checks and lets Exact FCI subsume type/size', () => {
	assert.deepStrictEqual(
		profilerResultAspects({ checks: [
			{ label: 'fileType', ok: true }, { label: 'fileSize', ok: true }, { label: 'content', ok: true },
		] }),
		[{ key: 'filetype', ok: true }, { key: 'size', ok: true }, { key: 'contents', ok: true }]);
	assert.deepStrictEqual(
		profilerResultAspects({ checks: [
			{ label: 'fileType', ok: true }, { label: 'fileSize', ok: true }, { label: 'fci', ok: false }, { label: 'content', ok: true },
		] }),
		[{ key: 'Exact FCI', ok: false }, { key: 'contents', ok: true }]);
	assert.deepStrictEqual(
		profilerResultAspects({ checks: [
			{ label: 'recordLen', ok: true }, { label: 'numRecords', ok: false },
		] }),
		[{ key: 'records', ok: false }]);
	assert.deepStrictEqual(profilerResultAspects({ checks: [{ label: 'exists', ok: true }] }), []);
});

test('profilerAspectSummary renders plain list when nothing failed', () => {
	const tr = s => s;
	assert.strictEqual(
		profilerAspectSummary([{ key: 'filetype', ok: true }, { key: 'size', ok: true }, { key: 'contents', ok: true }], false, tr),
		'filetype and size, contents');
	assert.strictEqual(
		profilerAspectSummary([{ key: 'filetype', ok: true }, { key: 'records', ok: true }, { key: 'contents', ok: true }], false, tr),
		'filetype and records, contents');
	assert.strictEqual(
		profilerAspectSummary([{ key: 'Exact FCI', ok: true }, { key: 'contents', ok: true }], false, tr),
		'Exact FCI, contents');
	assert.strictEqual(profilerAspectSummary([{ key: 'filetype', ok: true }], false, tr), 'filetype');
	assert.strictEqual(profilerAspectSummary([], false, tr), '');
});

test('profilerAspectSummary marks per-aspect when mixed', () => {
	const tr = s => s;
	assert.strictEqual(
		profilerAspectSummary([{ key: 'filetype', ok: true }, { key: 'size', ok: false }, { key: 'contents', ok: true }], true, tr),
		'filetype ✓, size ✗, contents ✓');
	assert.strictEqual(
		profilerAspectSummary([{ key: 'Exact FCI', ok: false }, { key: 'contents', ok: true }], true, tr),
		'Exact FCI ✗, contents ✓');
});

test('profilerRunRule records which records matched on a record mismatch', async () => {
	mockFetch({
		'/api/select': () => ({ name: 'EF.X', fid: '6F3A', file_type: 'linear_fixed', file_size: null, record_len: 2, num_of_rec: 3, exists: true }),
		'/api/read': () => ({ success: true, records: [{ num: 1, data: 'AA' }, { num: 2, data: 'XX' }, { num: 3, data: 'CC' }] }),
	});
	const res = await profilerRunRule({
		path: 'MF/7F20/6F3A', fileType: 'linear_fixed', recordLen: 2, numRecords: 3, fciMode: 'type_size',
		content: { mode: 'exact', kind: 'record', records: [{ num: 1, data: 'AA' }, { num: 2, data: 'BB' }, { num: 3, data: 'CC' }] },
	});
	assert.strictEqual(res.status, 'fail');
	assert.strictEqual(res.recordsMismatch, true);
	assert.deepStrictEqual(res.recordsMatched, [1, 3]);
});

const REC_SELECT_10 = { name: 'EF.X', fid: '6F3A', file_type: 'linear_fixed', file_size: null, record_len: 2, num_of_rec: 10, exists: true };
const REC_EXP_30 = (() => { const r = []; for (let i = 1; i <= 30; i++) r.push({ num: i, data: 'AB' }); return r; })();
const REC_ACT_10 = (() => { const r = []; for (let i = 1; i <= 10; i++) r.push({ num: i, data: 'AB' }); return r; })();

test('record count mismatch is reported once when numRecords is checked', async () => {
	mockFetch({ '/api/select': () => REC_SELECT_10, '/api/read': () => ({ success: true, records: REC_ACT_10 }) });
	const res = await profilerRunRule({
		path: 'MF/7F20/6F3A', fileType: 'linear_fixed', recordLen: 2, numRecords: 30, fciMode: 'type_size',
		content: { mode: 'exact', kind: 'record', records: REC_EXP_30 },
	});
	assert.strictEqual(res.status, 'fail');
	assert.ok(res.checks.some(c => c.label === 'numRecords' && c.ok === false));
	assert.ok(!res.checks.some(c => c.label === 'content.records'));
	assert.strictEqual(res.recordsMismatch, true);
	assert.deepStrictEqual(res.recordsMatched, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
	global.t = s => s;
	global.pysimCustomFiles = [];
	const report = profilerRenderReport([res]);
	assert.ok(report.includes('matching records: 10 of 30 (#1\u2013#10)'), report);
	delete global.t;
});

test('record count mismatch keeps content.records when numRecords is not checked (type mode)', async () => {
	mockFetch({ '/api/select': () => REC_SELECT_10, '/api/read': () => ({ success: true, records: REC_ACT_10 }) });
	const res = await profilerRunRule({
		path: 'MF/7F20/6F3A', fileType: 'linear_fixed', recordLen: 2, numRecords: 30, fciMode: 'type',
		content: { mode: 'exact', kind: 'record', records: REC_EXP_30 },
	});
	assert.strictEqual(res.status, 'fail');
	assert.ok(res.checks.some(c => c.label === 'content.records' && c.ok === false));
	assert.ok(!res.checks.some(c => c.label === 'numRecords'));
});

test('record count mismatch keeps content.records when numRecords passes but read differs', async () => {
	mockFetch({
		'/api/select': () => ({ ...REC_SELECT_10, num_of_rec: 3 }),
		'/api/read': () => ({ success: true, records: REC_ACT_10.slice(0, 2) }),
	});
	const res = await profilerRunRule({
		path: 'MF/7F20/6F3A', fileType: 'linear_fixed', recordLen: 2, numRecords: 3, fciMode: 'type_size',
		content: { mode: 'exact', kind: 'record', records: [{ num: 1, data: 'AB' }, { num: 2, data: 'AB' }, { num: 3, data: 'AB' }] },
	});
	assert.strictEqual(res.status, 'fail');
	assert.ok(res.checks.some(c => c.label === 'numRecords' && c.ok === true));
	assert.ok(res.checks.some(c => c.label === 'content.records' && c.ok === false));
});

test('profilerRenderReport includes the checked-aspects summary and matching-record note', () => {
	global.t = s => s;
	global.pysimCustomFiles = [];
	const html = profilerRenderReport([
		{ path: 'MF/7F20/6F3F', name: 'EF.GID2', status: 'pass', checks: [
			{ label: 'fileType', ok: true }, { label: 'fileSize', ok: true }, { label: 'content', ok: true },
		] },
		{ path: 'MF/7F20/6F3A', name: 'EF.X', status: 'fail', checks: [
			{ label: 'fileType', ok: true }, { label: 'fileSize', ok: false, expected: 4, actual: 99 }, { label: 'content', ok: true },
		] },
		{ path: 'MF/7F20/6F4E', name: 'EF.Y', status: 'fail', checks: [
			{ label: 'content.rec6', ok: false, expected: 'BB', actual: 'XX' },
			{ label: 'content.rec1', ok: true }, { label: 'content.rec2', ok: true }, { label: 'content.rec5', ok: true },
		], recordsMatched: [1, 2, 5], recordsTotal: 6 },
	]);
	assert.ok(html.includes('filetype and size, contents'));
	assert.ok(html.includes('filetype ✓, size ✗, contents ✓'));
	assert.ok(html.includes('matching records'));
	assert.ok(html.includes('3 of 6 (#1\u2013#2, #5)'));
	delete global.t;
});

test('profilerRawDataCheck identifies raw-data checks', () => {
	assert.strictEqual(profilerRawDataCheck({ label: 'fci' }), true);
	assert.strictEqual(profilerRawDataCheck({ label: 'content', expected: 'AABBCC' }), true);
	assert.strictEqual(profilerRawDataCheck({ label: 'content.rec3' }), true);
	assert.strictEqual(profilerRawDataCheck({ label: 'content', expected: 'readable' }), false);
	assert.strictEqual(profilerRawDataCheck({ label: 'content.records' }), false);
	assert.strictEqual(profilerRawDataCheck({ label: 'fileSize' }), false);
});

test('profilerRenderReport renders raw-data mismatches as aligned readonly fields', () => {
	global.t = s => s;
	global.pysimCustomFiles = [];
	const html = profilerRenderReport([
		{ path: 'MF/6F07', name: 'EF.IMSI', status: 'fail', checks: [
			{ label: 'fci', ok: false, expected: '621082024021', actual: '621082024022' },
		] },
		{ path: 'MF/7F20/6F3A', name: 'EF.X', status: 'fail', checks: [
			{ label: 'content.records', ok: false, expected: '30 records', actual: '10 records' },
		] },
	]);
	const fciBlock = html.split('</div>').find(s => s.includes('621082024021'));
	assert.ok(html.includes('readonly'));
	assert.ok((html.match(/readonly/g) || []).length >= 2);
	assert.ok(html.includes('font-mono'));
	assert.ok(html.includes('value="621082024021"'));
	assert.ok(html.includes('value="621082024022"'));
	assert.ok(html.includes('text-right shrink-0 w-24'));
	// non-raw check stays inline
	assert.ok(html.includes('content.records: expected'));
	assert.ok(!fciBlock.includes(': expected'));
	delete global.t;
});

// --- FCP/FCI decoding (ISO 7816-4 5.3.3, TS 102 221 11.1.1.4) ---

const FCP_TRANSPARENT = '6212800200098202412183026F078A0105880110';
const FCP_LINFIX = '620E82054221006E0583026F3A8A0105';
const FCP_DF = '620B8202782183027F208A0105';
const FCP_BERTLV = '620B8202792183026F018A0105';

test('fcpDecode decodes a transparent EF FCP template', () => {
	const d = fcpDecode(FCP_TRANSPARENT);
	assert.strictEqual(d.ok, true);
	assert.strictEqual(d.template, '62');
	const by = {};
	d.items.forEach(it => { by[it.key] = it; });
	assert.strictEqual(by['80'].decoded, '9 bytes');
	assert.strictEqual(by['82'].decoded, 'shareable, working EF, transparent, data coding 21');
	assert.strictEqual(by['83'].decoded, '6F07');
	assert.strictEqual(by['8A'].decoded, 'operational, activated');
	assert.strictEqual(by['88'].decoded, '2');
});

test('fcpDecode decodes linear fixed file descriptor (record length/count)', () => {
	const d = fcpDecode(FCP_LINFIX);
	assert.strictEqual(d.ok, true);
	const fd = d.items.find(it => it.key === '82');
	assert.strictEqual(fd.decoded, 'shareable, working EF, linear fixed, data coding 21, record length 110, 5 records');
});

test('fcpDecode decodes DF and BER-TLV structures', () => {
	assert.strictEqual(fcpDecode(FCP_DF).items.find(it => it.key === '82').decoded, 'shareable, DF/ADF, data coding 21');
	assert.strictEqual(fcpDecode(FCP_BERTLV).items.find(it => it.key === '82').decoded, 'shareable, BER-TLV EF, data coding 21');
});

test('fcpDecode maps life cycle status per table 11.7b', () => {
	const lcs = v => fcpDecode('6207820278218A01' + v).items.find(it => it.key === '8A').decoded;
	assert.strictEqual(lcs('00'), 'no information');
	assert.strictEqual(lcs('01'), 'creation');
	assert.strictEqual(lcs('03'), 'initialization');
	assert.strictEqual(lcs('05'), 'operational, activated');
	assert.strictEqual(lcs('04'), 'operational, deactivated');
	assert.strictEqual(lcs('0C'), 'termination');
	assert.strictEqual(lcs('0D'), 'termination');
	assert.strictEqual(lcs('80'), 'proprietary (80)');
	assert.strictEqual(lcs('8C'), 'proprietary (8C)');
	assert.strictEqual(lcs('2C'), 'proprietary (2C)');
	// Table 11.7b: an unlisted value with b8-b5 clear is RFU, not proprietary
	assert.strictEqual(lcs('02'), 'RFU (02)');
});

test('fcpDecode decodes the PS template DO (C6) with PIN key references', () => {
	// TS 102 221 11.1.1.4.10 / 9.5.2: PS_DO bitmap over the following key refs
	const dec = hex => fcpDecode('620BC609' + hex).items.find(it => it.key === 'C6').decoded;
	assert.strictEqual(dec('9001C0950108830101'), 'PIN app1: enabled, verify');
	assert.strictEqual(fcpPsTemplate('9001C095010883010183010A'),
		'PIN app1: enabled, verify; ADM1: enabled, always verified');
	assert.strictEqual(fcpPsTemplate('90014083010183010A'),
		'PIN app1: disabled, always verified; ADM1: enabled, always verified');
	assert.strictEqual(fcpPsTemplate('900100830111'), 'universal PIN: disabled, always verified');
});

test('fcpDecode decodes A5 proprietary sub-TLVs', () => {
	const d = fcpDecode('62128202412183026F078A0105A5058503000000');
	const by = {};
	d.items.forEach(it => { by[it.key] = it; });
	assert.strictEqual(by['A5'].decoded, null);
	assert.strictEqual(by['A5/85'].decoded, '0 bytes');
});

test('fcpFileDescriptor shows record length/count only for record-structured files', () => {
	// TS 102 221 §11.1.1.4.3 pp. 90-91: bytes 5-6 (record length) and 7
	// (number of records) are mandatory for linear fixed and cyclic files,
	// otherwise not applicable.  Descriptor 01 = transparent -> no record
	// parameters even when the DO carries them.
	assert.strictEqual(fcpDo('82', '012100300A').decoded,
		'not shareable, working EF, transparent, data coding 21');
	// 46 = shareable, working EF, cyclic -> record length 0003, 10 records
	assert.strictEqual(fcpDo('82', '462100030A').decoded,
		'shareable, working EF, cyclic, data coding 21, record length 3, 10 records');
	// linear fixed (42) still shows the record parameters
	assert.strictEqual(fcpDo('82', '4221000F05').decoded,
		'shareable, working EF, linear fixed, data coding 21, record length 15, 5 records');
	// a DF/ADF descriptor never shows record parameters
	assert.strictEqual(fcpDo('82', '7821000F05').decoded,
		'shareable, DF/ADF, data coding 21');
});

test('fcpFileDescriptor follows TS 102 221 Table 11.5 (shareable b7, structure, RFU)', () => {
	// b7 (0x40) is the shareable flag (b8 is RFU); structure b3-b1 per Table 11.5
	assert.strictEqual(fcpDo('82', '01').decoded, 'not shareable, working EF, transparent');
	assert.strictEqual(fcpDo('82', '41').decoded, 'shareable, working EF, transparent');
	assert.strictEqual(fcpDo('82', '02').decoded, 'not shareable, working EF, linear fixed');
	assert.strictEqual(fcpDo('82', '06').decoded, 'not shareable, working EF, cyclic');
	// Table 11.5 blank rows: b6-b4 = 010/011/101/110 have no meaning (not
	// defined), only 100 is RFU; b3-b1 = 011/101 blank (not defined), 100/111 RFU
	assert.strictEqual(fcpDo('82', '11').decoded, 'not shareable, not defined (2), transparent');
	assert.strictEqual(fcpDo('82', '21').decoded, 'not shareable, RFU (4), transparent');
	assert.strictEqual(fcpDo('82', '29').decoded, 'not shareable, not defined (5), transparent');
	assert.strictEqual(fcpDo('82', '03').decoded, 'not shareable, working EF, not defined (3)');
	assert.strictEqual(fcpDo('82', '05').decoded, 'not shareable, working EF, not defined (5)');
	// b3-b1 = 100 / 111 are RFU (ISO Table 14 called them linear variable / cyclic TLV)
	assert.strictEqual(fcpDo('82', '04').decoded, 'not shareable, working EF, RFU (4)');
	assert.strictEqual(fcpDo('82', '07').decoded, 'not shareable, working EF, RFU (7)');
	// b6-b4 = 111: DF/ADF (000) and BER-TLV (001) only; other b3-b1 stay RFU
	assert.strictEqual(fcpDo('82', '38').decoded, 'not shareable, DF/ADF');
	assert.strictEqual(fcpDo('82', '39').decoded, 'not shareable, BER-TLV EF');
	assert.strictEqual(fcpDo('82', '3A').decoded, 'not shareable, RFU (3A)');
	// b8 = 1 is the RFU row for the whole descriptor byte: the lower bits
	// (shareable/type/structure and the data coding) are not decoded.
	assert.strictEqual(fcpDo('82', 'C1').decoded, 'RFU (C1)');
	assert.strictEqual(fcpDo('82', 'C121').decoded, 'RFU (C1)');
});

test('power consumption voltage class E is b6 (Table 6.1 ATR coding)', () => {
	const d = fcpDecode('6207A5058103200A0A');
	assert.strictEqual(d.items.find(it => it.key === 'A5/81').decoded, 'class E, 10 mA, 1 MHz');
});

test('UICC characteristics decode the clock-stop preference bits (b4-b3)', () => {
	// b1=1 (allowed), b4-b3=01 (high preferred), b5=A
	assert.strictEqual(fcpDo('A5/80', '15').decoded, 'clock stop allowed, high level preferred, class A');
	// b1=0 (not allowed), b4-b3=10 (unless at low level), no class
	assert.strictEqual(fcpDo('A5/80', '08').decoded, 'clock stop not allowed, unless at low level');
});

test('fcpDecode unwraps an FCI 6F template and rejects malformed input', () => {
	const d = fcpDecode('6F146212800200098202412183026F078A0105880110');
	assert.strictEqual(d.ok, true);
	assert.strictEqual(d.template, '62');
	assert.strictEqual(d.items.find(it => it.key === '80').decoded, '9 bytes');

	assert.strictEqual(fcpDecode('').ok, false);
	assert.strictEqual(fcpDecode('ZZZZ').ok, false);
	assert.strictEqual(fcpDecode('6214800200098202412183').ok, false); // truncated
	assert.strictEqual(fcpDecode('6213' + FCP_TRANSPARENT.slice(4)).ok, false); // wrong outer length
});

test('fcpDecode accepts long-form BER lengths (81/82) — editor preview regression', () => {
	// 62 12 <18B> vs 62 81 12 <same content>
	const long81 = '628112' + FCP_TRANSPARENT.slice(4);
	const d1 = fcpDecode(long81);
	assert.strictEqual(d1.ok, true);
	assert.strictEqual(d1.items.find(it => it.key === '80').decoded, '9 bytes');

	// 2-byte length form
	const d2 = fcpDecode('62820004' + '80020009');
	assert.strictEqual(d2.ok, true);
	assert.strictEqual(d2.items.find(it => it.key === '80').decoded, '9 bytes');

	// nested A5 with a long-form length (A5 81 05 …)
	const d3 = fcpDecode('62138202412183026F078A0105A581058503000000');
	assert.strictEqual(d3.ok, true);
	assert.strictEqual(d3.items.find(it => it.key === 'A5/85').decoded, '0 bytes');

	// FCP content >= 128 bytes uses a long-form outer length
	let big = '';
	for (let i = 0; i < 13; i++) big += '8808' + '0102030405060708'; // 13 x 10B = 130B
	const d4 = fcpDecode('628182' + big);
	assert.strictEqual(d4.ok, true);
	assert.strictEqual(d4.items.filter(it => it.key === '88').length, 13);

	global.t = s => s;
	assert.ok(profilerFciPreviewItems(long81).includes('File size: '));
	delete global.t;
});

test('fcpDiffHtml highlights differing FCI parameters', () => {
	global.t = s => s;
	const same = fcpDiffHtml(FCP_TRANSPARENT, FCP_TRANSPARENT);
	assert.ok(same.includes('File size'));
	assert.ok(!same.includes('text-red-600'));
	const diff = fcpDiffHtml(FCP_TRANSPARENT, '62128002000A8202412183026F078A0105880110');
	assert.ok(diff.includes('9 bytes'));
	assert.ok(diff.includes('10 bytes'));
	assert.ok(diff.includes('text-red-600'));
	assert.ok(fcpDiffHtml('garbage', FCP_TRANSPARENT).includes('Truncated length field'));
	assert.strictEqual(fcpDiffHtml('', ''), '');
	delete global.t;
});

test('pysimFsInfoHtml shows FID, type, size and the decoded FCI', () => {
	global.t = s => s;
	const hex = '621A82054221000F0583026F4F8A01058B036F06098002004B8801B0';
	const out = pysimFsInfoHtml({ fid: '6f4f', file_type: 'linear_fixed', file_size: 75, record_len: 15, num_of_rec: 5, fci_hex: hex }, 'EF.SAMPLE');
	assert.ok(out.includes('FID: 6F4F'), out);
	assert.ok(out.includes('File type: linear_fixed'), out);
	assert.ok(out.includes('Size: 75'), out);
	assert.ok(out.includes('Record length: 15'), out);
	assert.ok(out.includes('Record count: 5'), out);
	assert.ok(!out.includes('Decoded FCI'), out);
	assert.ok(out.includes('File descriptor'), out);
	// the header already shows the size -> the FCI File size row is dropped
	assert.ok(!out.includes('File size:'), out);
	assert.ok(!out.includes('75 bytes'), out);
	// the short file identifier is merged into the file identifier row
	assert.ok(out.includes('6F4F · Short file identifier: 22'), out);
	assert.ok(!out.includes('<div>Short file identifier:'), out);
	// the metadata line and the FCI rows share one bordered container whose
	// legend is the symbolic name
	assert.ok(out.indexOf('<fieldset') < out.indexOf('<legend'), out);
	assert.ok(out.indexOf('<legend') < out.indexOf('FID: 6F4F'), out);
	assert.ok(out.indexOf('FID: 6F4F') < out.indexOf('File descriptor'), out);
	assert.ok(out.includes('<legend class="px-1 text-xs font-mono font-medium text-gray-500 dark:text-slate-400">EF.SAMPLE</legend>'), out);
	delete global.t;
});

test('pysimFsInfoHtml labels a 2G SIM select response instead of FCP decoding it', () => {
	global.t = s => s;
	const out = pysimFsInfoHtml({
		fid: '2FE2', file_type: 'transparent', file_size: 10,
		record_len: null, num_of_rec: null, fci_form: 'gsm',
		fci_hex: '0000000A2FE204000F00FF01060000002F0604',
	}, 'EF.ICCID');
	assert.ok(out.includes('FID: 2FE2'), out);
	assert.ok(out.includes('Size: 10'), out);
	assert.ok(out.includes('TS 51 011 file information'), out);
	// the BER FCP decoder is not run on the GSM bytes (no corrupt-FCI note)
	assert.ok(!out.includes('corrupt'), out);
	delete global.t;
});

test('pysimFsInfoHtml keeps the FCI File size when the header has none', () => {
	global.t = s => s;
	const hex = '621A82054221000F0583026F4F8A01058B036F06098002004B8801B0';
	const out = pysimFsInfoHtml({ fid: '6f4f', file_type: 'linear_fixed', file_size: null, record_len: 15, num_of_rec: 5, fci_hex: hex });
	assert.ok(!out.includes('Size:'), out);
	assert.ok(out.includes('File size:'), out);
	assert.ok(out.includes('75 bytes'), out);
	delete global.t;
});

test('fcpArrRef parses the three 8B referencing forms', () => {
	assert.deepStrictEqual(fcpArrRef('17'), { implicit: true, record: 23 });
	assert.deepStrictEqual(fcpArrRef('2F0617'), { fid: '2F06', record: 23 });
	assert.deepStrictEqual(fcpArrRef('2f0600170101'), {
		fid: '2F06', pairs: [{ seid: 0, record: 23 }, { seid: 1, record: 1 }] });
	assert.strictEqual(fcpArrRef('2F060'), null);   // odd length
	assert.strictEqual(fcpArrRef('ZZZZZZ'), null);  // not hex
});

test('fcpDo decodes every 8B referencing form', () => {
	global.t = s => s;
	assert.strictEqual(fcpDo('8B', '2F0617').decoded, 'EF_ARR 2F06, record 23');
	assert.strictEqual(fcpDo('8B', '17').decoded, 'record 23 (implicit EF_ARR)');
	assert.strictEqual(fcpDo('8B', '2F0600170101').decoded,
		'EF_ARR 2F06, SE00 \u2192 record 23, SE01 \u2192 record 1');
	assert.strictEqual(fcpDo('8B', '2F06').decoded, '2F06');
	delete global.t;
});

test('the FCI view shows the referenced EF.ARR rules when the ARR is known', () => {
	global.t = s => s;
	// the stk_params fixture FCI with 8B 03 2F06 02 (record 2)
	const hex = '621A82054221000F0583026F4F8A01058B032F06028802004B8801B0';
	const arrs = [{ fid: '2F06', path: 'MF/2F06', record_len: 6, num_records: 2,
		records: ['FFFFFFFFFFFFFFFFFFFFFFFF', '800101A40683010A950108'] }];
	const out = profilerFciPreviewItems(hex, { arr: arrs, path: 'MF/7F20/6F07' });
	assert.ok(out.includes('EF_ARR 2F06, record 2'), out);
	assert.ok(out.includes('AM 0x01 (READ/SEARCH (EF) / DELETE FILE child (DF)): ADM1 (verify)'), out);
	assert.ok(out.includes('\u21b3'), out);
	// without ARR data the row is unchanged
	const plain = profilerFciPreviewItems(hex);
	assert.ok(plain.includes('EF_ARR 2F06, record 2'), plain);
	assert.ok(!plain.includes('ADM1'), plain);
	// an out-of-range record stays silent
	const hex9 = '621A82054221000F0583026F4F8A01058B032F06098802004B8801B0';
	const oor = profilerFciPreviewItems(hex9, { arr: arrs, path: 'MF/2F06' });
	assert.ok(oor.includes('EF_ARR 2F06, record 9'), oor);
	assert.ok(!oor.includes('ADM1'), oor);
	delete global.t;
});

test('the implicit 8B form uses the ARR of the file\'s DF', () => {
	global.t = s => s;
	// 8B 01 02: implicit EF_ARR, record 2
	const hex = '621882054221000F0583026F4F8A01058B01028002004B8801B0';
	const arrs = [
		{ fid: '2F06', path: 'MF/2F06', records: ['FFFFFFFF', '800101A40683010A950108'] },
		{ fid: '6F06', path: 'ADF.USIM/6F06', records: ['FFFFFFFF', '8001019000'] },
	];
	// an ADF.USIM file resolves against the ADF's 6F06 copy
	const adf = profilerFciPreviewItems(hex, { arr: arrs, path: 'ADF.USIM/6F07' });
	assert.ok(adf.includes('record 2 (implicit EF_ARR)'), adf);
	assert.ok(adf.includes('AM 0x01 (READ/SEARCH (EF) / DELETE FILE child (DF)): always'), adf);
	assert.ok(!adf.includes('ADM1'), adf);
	// an MF-tree file resolves against MF/2F06
	const mf = profilerFciPreviewItems(hex, { arr: arrs, path: 'MF/7F20/6F07' });
	assert.ok(mf.includes('AM 0x01 (READ/SEARCH (EF) / DELETE FILE child (DF)): ADM1 (verify)'), mf);
	delete global.t;
});

test('the snapshot FCI view resolves references from the snapshot ARR', () => {
	global.t = s => s;
	const snap = { files: [
		{ path: 'MF/2F06', name: 'EF.ARR', fileType: 'linear_fixed', recordLen: 6, numRecords: 2,
		  content: { kind: 'record', records: [{ num: 1, data: 'FFFFFFFFFFFFFFFFFFFFFFFF' },
			{ num: 2, data: '800101A40683010A950108' }] } },
		{ path: 'MF/7F20/6F07', name: 'EF.IMSI',
		  fciHex: '621A82054221000F0583026F4F8A01058B032F06028802004B8801B0' },
	]};
	const arrs = profilerSnapshotArr(snap);
	assert.deepStrictEqual(arrs.map(a => a.fid), ['2F06']);
	const out = profilerFciPreviewItems(snap.files[1].fciHex, { arr: arrs, path: snap.files[1].path });
	assert.ok(out.includes('AM 0x01 (READ/SEARCH (EF) / DELETE FILE child (DF)): ADM1 (verify)'), out);
	delete global.t;
});

test('pysimFsInfoHtml shows the referenced ARR rules when given the cache', () => {
	global.t = s => s;
	const hex = '621A82054221000F0583026F4F8A01058B032F06028802004B8801B0';
	const arrs = [{ fid: '2F06', path: 'MF/2F06', records: ['', '800101a40683010a950108'] }];
	const out = pysimFsInfoHtml({ fid: '6f4f', file_type: 'linear_fixed', file_size: 75,
		record_len: 15, num_of_rec: 5, fci_hex: hex }, 'EF.SAMPLE',
		{ arr: arrs, path: 'MF/7F20/6F4F' });
	assert.ok(out.includes('EF_ARR 2F06, record 2'), out);
	assert.ok(out.includes('ADM1 (verify)'), out);
	delete global.t;
});

test('pysimArrEnsure does not cache a transient failure', async () => {
	_pysimArrCache = null;
	_pysimCardSession = 7;
	let calls = 0;
	globalThis.pysimFetch = async () => {
		calls++;
		if (calls === 1) throw new Error('server down');
		return { arrs: [{ fid: '2F06' }] };
	};
	// the failure is not cached: the next call retries and succeeds
	assert.deepStrictEqual(await pysimArrEnsure(), []);
	assert.strictEqual(_pysimArrCache, null);
	assert.deepStrictEqual(await pysimArrEnsure(), [{ fid: '2F06' }]);
	assert.strictEqual(calls, 2);
	// the success is cached for the card session
	assert.deepStrictEqual(await pysimArrEnsure(), [{ fid: '2F06' }]);
	assert.strictEqual(calls, 2);
	// a session change refetches
	_pysimCardSession = 8;
	await pysimArrEnsure();
	assert.strictEqual(calls, 3);
	delete globalThis.pysimFetch;
	_pysimArrCache = null;
	_pysimCardSession = null;
});

test('fcpWithoutArrRef drops only the 8B referencing DO', () => {
	const a = '621A82054221000F0583026F4F8A01058B032F06028802004B8801B0';
	const b = '621A82054221000F0583026F4F8A01058B032F06098802004B8801B0';
	const wa = fcpWithoutArrRef(a), wb = fcpWithoutArrRef(b);
	assert.ok(wa && wb, 'parseable');
	assert.strictEqual(wa, wb);                    // only the record number differed
	assert.ok(!wa.includes('8B03'), wa);           // the reference is gone
	assert.ok(wa.includes('82054221000F05'), wa);  // every other DO is kept
	assert.strictEqual(fcpWithoutArrRef('garbage'), null);
});

test('fcpArrRefFromFci reads the 8B reference of an FCI', () => {
	assert.deepStrictEqual(fcpArrRefFromFci('621A82054221000F0583026F4F8A01058B032F06028802004B8801B0'),
		{ fid: '2F06', record: 2 });
	assert.strictEqual(fcpArrRefFromFci('621582054221000F0583026F4F8A01058002004B8801B0'), null);
});

test('access rules are captured from a snapshot rule', () => {
	const snap = { files: [
		{ path: 'MF/2F06', name: 'EF.ARR', fileType: 'linear_fixed', recordLen: 6, numRecords: 2,
		  content: { kind: 'record', records: [{ num: 1, data: 'FFFF' },
			{ num: 2, data: '800101A40683010A950108' }] } },
		{ path: 'MF/7F20/6F07', name: 'EF.IMSI',
		  fciHex: '621A82054221000F0583026F4F8A01058B032F06028802004B8801B0' },
	]};
	const arrs = profilerSnapshotArr(snap);
	const rule = profilerBuildFileRuleFromSnapshot(snap.files[1], new Set(), null, 'type_size', null, arrs);
	assert.deepStrictEqual(rule.accessRules,
		{ expected: ['AM 0x01 (READ/SEARCH (EF) / DELETE FILE child (DF)): ADM1 (verify)'] });
	// without the ARR copies the reference is captured as unresolved, so the
	// check reports it instead of looking clean (v4.5.0)
	const bare = profilerBuildFileRuleFromSnapshot(snap.files[1], new Set(), null, 'type_size', null, []);
	assert.deepStrictEqual(bare.accessRules,
		{ expected: [], unresolved: true, ref: '2F0602', reason: 'no copy' });
});

test('profilerRunRule checks the access rules against the ARR copies', async () => {
	const FCI2 = '621A82054221000F0583026F4F8A01058B032F06028802004B8801B0';
	const ADM = 'AM 0x01 (READ/SEARCH (EF) / DELETE FILE child (DF)): ADM1 (verify)';
	const ALW = 'AM 0x01 (READ/SEARCH (EF) / DELETE FILE child (DF)): always';
	const arrs = [{ fid: '2F06', path: 'MF/2F06', records: ['FFFF', '800101A40683010A950108'] }];
	const src = (fci, a) => ({
		select: async () => ({ name: 'EF.SAMPLE', file_type: 'linear_fixed', file_size: null,
			record_len: 6, num_of_rec: 2, fci_hex: fci, exists: true }),
		read: async () => ({ success: false }),
		arrs: () => a,
	});
	const rule = fciHex => ({ type: 'file', path: 'MF/7F20/6F07', name: 'EF.SAMPLE',
		fileType: 'linear_fixed', fciMode: 'type_size', fciHex: fciHex, accessRules: { expected: [ADM] } });
	// pass
	const ok = await profilerRunRule(rule(FCI2), src(FCI2, arrs));
	assert.strictEqual(ok.status, 'pass', JSON.stringify(ok.checks));
	// mismatch: missing + extra
	const bad = await profilerRunRule(
		{ ...rule(FCI2), accessRules: { expected: [ALW] } }, src(FCI2, arrs));
	assert.strictEqual(bad.status, 'fail');
	const c1 = bad.checks.find(c => c.label === 'accessRules');
	assert.deepStrictEqual(c1.missing, [ALW]);
	assert.deepStrictEqual(c1.extra, [ADM]);
	// no EF.ARR reference on the card
	const FCI0 = '621582054221000F0583026F4F8A01058002004B8801B0';
	const noref = await profilerRunRule(rule(FCI2), src(FCI0, arrs));
	assert.strictEqual(noref.status, 'fail');
	assert.strictEqual(noref.checks.find(c => c.label === 'accessRules').actual, null);
	// unresolvable (no cached ARR / record out of range)
	const unres = await profilerRunRule(rule(FCI2), src(FCI2, []));
	assert.strictEqual(unres.status, 'error');
	assert.ok(unres.checks.find(c => c.label === 'accessRules').unresolved);
});

test('the access-rules Contains mode checks the listed rules per operation', async () => {
	const FCI2 = '621A82054221000F0583026F4F8A01058B032F06028802004B8801B0';
	const line = (am, scs) => fcpArrRuleEncode({ kind: 'bits', am: am, scs: scs });
	const ALW = { kind: 'alw' }, ADM1 = { kind: 'key', ref: 0x0A, uq: 0x08 };
	// the card's record: READ+WRITE combined always, the other bits ADM1, RESIZE never
	const arrs = [{ fid: '2F06', path: 'MF/2F06',
		records: ['FFFF', '800105900080011AA40683010A9501088401D49700'] }];
	const src = {
		select: async () => ({ name: 'EF.SAMPLE', file_type: 'linear_fixed', file_size: null,
			record_len: 6, num_of_rec: 2, fci_hex: FCI2, exists: true }),
		read: async () => ({ success: false }),
		arrs: () => arrs,
	};
	const rule = ar => ({ type: 'file', path: 'MF/7F20/6F07', name: 'EF.SAMPLE',
		fileType: 'linear_fixed', fciMode: 'type_size', fciHex: FCI2, accessRules: ar });
	// READ/WRITE always, RESIZE not listed: the combined 0x05 satisfies both
	// lines; the ADM1 and RESIZE rules are not checked
	const ok = await profilerRunRule(rule({ mode: 'contains', expected: [line(0x01, [ALW]), line(0x04, [ALW])] }), src);
	assert.strictEqual(ok.status, 'pass', JSON.stringify(ok.checks));
	assert.strictEqual(ok.checks.find(c => c.label === 'accessRules').mode, 'contains');
	// the same lines in the default exact mode fail on the AM grouping
	const ex = await profilerRunRule(rule({ expected: [line(0x01, [ALW]), line(0x04, [ALW])] }), src);
	assert.strictEqual(ex.status, 'fail');
	assert.strictEqual(ex.checks.find(c => c.label === 'accessRules').missing.length, 2);
	// a listed operation the card grants with another condition fails
	const miss = await profilerRunRule(rule({ mode: 'contains', expected: [line(0x02, [ALW])] }), src);
	assert.strictEqual(miss.status, 'fail');
	const mc = miss.checks.find(c => c.label === 'accessRules');
	assert.deepStrictEqual(mc.missing, [line(0x02, [ALW])]);
	assert.deepStrictEqual(mc.extra, []);
	// the RESIZE condition is checked when listed
	const resize = fcpArrRuleEncode({ kind: 'resize', scs: [{ kind: 'nev' }] });
	const rOk = await profilerRunRule(rule({ mode: 'contains', expected: [resize] }), src);
	assert.strictEqual(rOk.status, 'pass', JSON.stringify(rOk.checks));
	const rBad = await profilerRunRule(rule({ mode: 'contains',
		expected: [fcpArrRuleEncode({ kind: 'resize', scs: [ADM1] })] }), src);
	assert.strictEqual(rBad.status, 'fail');
});

test('ignoreFciRef compares the FCI without the EF.ARR reference', async () => {
	const FCI2 = '621A82054221000F0583026F4F8A01058B032F06028802004B8801B0';
	const FCI9 = '621A82054221000F0583026F4F8A01058B032F06098802004B8801B0';
	const ALW = 'AM 0x01 (READ/SEARCH (EF) / DELETE FILE child (DF)): always';
	// record 2 and record 9 carry the same rule
	const arrs = [{ fid: '2F06', path: 'MF/2F06',
		records: ['', '8001019000', '', '', '', '', '', '', '8001019000'] }];
	const src = fci => ({
		select: async () => ({ name: 'EF.SAMPLE', file_type: 'linear_fixed', fci_hex: fci, exists: true }),
		read: async () => ({ success: false }),
		arrs: () => arrs,
	});
	const rule = { type: 'file', path: 'MF/7F20/6F07', fileType: 'linear_fixed', fciMode: 'exact',
		fciHex: FCI2, accessRules: { expected: [ALW], ignoreFciRef: true } };
	const res = await profilerRunRule(rule, src(FCI9));
	assert.strictEqual(res.status, 'pass', JSON.stringify(res.checks));
	assert.strictEqual(res.checks.find(c => c.label === 'fci').ignoredRef, true);
	// without the flag the same setup fails on the FCI
	const strict = await profilerRunRule({ ...rule, accessRules: { expected: [ALW] } }, src(FCI9));
	assert.strictEqual(strict.status, 'fail');
	assert.strictEqual(strict.checks.find(c => c.label === 'fci').ok, false);
});

test('a 6F06 reference resolves to the file DF\'s own ARR copy', () => {
	global.t = s => s;
	// 8B 03 6F06 01: record 1 of the DF-tree copy
	const hex = '621A82054221000F0583026F4F8A01058B036F06018802004B8801B0';
	const dfCopy = { fid: '6F06', path: 'MF/7F20/6F06', records: ['8001019000'] };
	const adfCopy = { fid: '6F06', path: 'ADF.USIM/6F06', records: ['800101A40683010A950108'] };
	// the file's own DF copy wins (ISO 7816-4 5.4.3.3 walk-up)
	const df = profilerFciPreviewItems(hex, { arr: [dfCopy, adfCopy], path: 'MF/7F20/6F07' });
	assert.ok(df.includes(': always'), df);
	assert.ok(!df.includes('ADM1'), df);
	// an ADF.USIM file uses the ADF's copy
	const adf = profilerFciPreviewItems(hex, { arr: [dfCopy, adfCopy], path: 'ADF.USIM/6F07' });
	assert.ok(adf.includes(': ADM1'), adf);
	// two candidates outside the file's chain stay unresolved (silent)
	const none = profilerFciPreviewItems(hex, { arr: [dfCopy, adfCopy], path: 'MF/7F10/6F07' });
	assert.ok(!none.includes('ADM1') && !none.includes(': always'), none);
	// a single candidate outside the chain still resolves
	const uniq = profilerFciPreviewItems(hex, { arr: [adfCopy], path: 'MF/7F10/6F07' });
	assert.ok(uniq.includes(': ADM1'), uniq);
	delete global.t;
});

test('the implicit form prefers the file DF\'s own ARR copy', () => {
	global.t = s => s;
	// 8B 01 01: implicit EF_ARR, record 1
	const hex = '621882054221000F0583026F4F8A01058B01018002004B8801B0';
	const dfCopy = { fid: '6F06', path: 'MF/7F20/6F06', records: ['8001019000'] };
	const mfCopy = { fid: '2F06', path: 'MF/2F06', records: ['800101A40683010A950108'] };
	// the DF's own copy wins
	const df = profilerFciPreviewItems(hex, { arr: [dfCopy, mfCopy], path: 'MF/7F20/6F07' });
	assert.ok(df.includes(': always'), df);
	// without it the walk-up reaches the MF copy
	const up = profilerFciPreviewItems(hex, { arr: [mfCopy], path: 'MF/7F20/6F07' });
	assert.ok(up.includes(': ADM1'), up);
	delete global.t;
});

test('fcpArrRuleParse/Encode round-trips the decoded rule forms', () => {
	const lines = [
		'AM 0x01 (READ/SEARCH (EF) / DELETE FILE child (DF)): always',
		'AM 0x1A (ACTIVATE + DEACTIVATE + UPDATE/ERASE (EF) / CREATE FILE EF (DF)): ADM1 (verify)',
		'AM 0x02 (UPDATE/ERASE (EF) / CREATE FILE EF (DF)): PIN app1 (verify) AND ADM1 (verify)',
		'RESIZE FILE (AM_DO 0x84, INS 0xD4): never',
		'INCREASE (AM_DO 0x84, INS 0x32): ADM1 (verify)',
		'AM 0x01 (READ/SEARCH (EF) / DELETE FILE child (DF))',
	];
	for (const line of lines) {
		const m = fcpArrRuleParse(line);
		assert.strictEqual(m.raw, undefined, line);
		assert.strictEqual(fcpArrRuleEncode(m), line, line);
	}
	// template forms and unknown conditions stay raw and unchanged
	for (const raw of [
		'AM 0x02 (UPDATE/ERASE (EF) / CREATE FILE EF (DF)): (PIN app1 (verify) OR PIN app2 (verify))',
		'AM 0x01 (READ/SEARCH (EF) / DELETE FILE child (DF)): SM CRT 0xB4',
		'command description 0x85 (D4)',
	]) {
		const rm = fcpArrRuleParse(raw);
		assert.strictEqual(rm.raw, raw, raw);
		assert.strictEqual(fcpArrRuleEncode(rm), raw, raw);
	}
});

test('fcpArrRule mutators re-encode the canonical line', () => {
	let m = fcpArrRuleParse('AM 0x01 (READ/SEARCH (EF) / DELETE FILE child (DF)): always');
	m = fcpArrRuleToggleBit(m, 0x02, true);
	assert.strictEqual(fcpArrRuleEncode(m),
		'AM 0x03 (UPDATE/ERASE (EF) / CREATE FILE EF (DF) + READ/SEARCH (EF) / DELETE FILE child (DF)): always');
	m = fcpArrRuleSetSc(m, 0, 'key:10');           // 10 = 0x0A = ADM1
	assert.ok(fcpArrRuleEncode(m).endsWith(': ADM1 (verify)'), fcpArrRuleEncode(m));
	m = fcpArrRuleSetUq(m, 0, 0x00);
	assert.ok(fcpArrRuleEncode(m).endsWith(': ADM1 (verification not used)'), fcpArrRuleEncode(m));
	m = fcpArrRuleAddSc(m);
	assert.ok(fcpArrRuleEncode(m).endsWith(': ADM1 (verification not used) AND always'), fcpArrRuleEncode(m));
	m = fcpArrRuleRemoveSc(m, 1);
	assert.ok(fcpArrRuleEncode(m).endsWith(': ADM1 (verification not used)'), fcpArrRuleEncode(m));
	m = fcpArrRuleSetKind(m, 'resize');
	assert.strictEqual(fcpArrRuleEncode(m), 'RESIZE FILE (AM_DO 0x84, INS 0xD4): ADM1 (verification not used)');
	m = fcpArrRuleSetSc(m, 0, 'never');
	assert.strictEqual(fcpArrRuleEncode(m), 'RESIZE FILE (AM_DO 0x84, INS 0xD4): never');
	// a raw model is never modified
	const raw = fcpArrRuleParse('command description 0x85 (D4)');
	assert.strictEqual(fcpArrRuleEncode(fcpArrRuleToggleBit(raw, 0x01, true)), 'command description 0x85 (D4)');
});

test('fcpArrRuleSatisfied matches per operation, whatever the AM grouping', () => {
	const line = (am, scs) => fcpArrRuleEncode({ kind: 'bits', am: am, scs: scs });
	const ALW = { kind: 'alw' }, ADM1 = { kind: 'key', ref: 0x0A, uq: 0x08 };
	// the card combines READ+WRITE in one AM byte and grants the other bits ADM1
	const card = [line(0x05, [ALW]), line(0x1A, [ADM1])];
	assert.ok(fcpArrRuleSatisfied(line(0x01, [ALW]), card));  // READ covered by the combined 0x05
	assert.ok(fcpArrRuleSatisfied(line(0x04, [ALW]), card));  // WRITE too
	assert.ok(fcpArrRuleSatisfied(line(0x1A, [ADM1]), card)); // a multi-bit rule, same grouping
	assert.ok(!fcpArrRuleSatisfied(line(0x02, [ALW]), card)); // UPDATE is ADM1, not always
	assert.ok(!fcpArrRuleSatisfied(line(0x08, [ALW]), card)); // DEACTIVATE is ADM1
	// a command entry keys by command, not by bits
	const resize = fcpArrRuleEncode({ kind: 'resize', scs: [{ kind: 'nev' }] });
	assert.ok(fcpArrRuleSatisfied(resize, card.concat([resize])));
	assert.ok(!fcpArrRuleSatisfied(fcpArrRuleEncode({ kind: 'resize', scs: [ADM1] }), card.concat([resize])));
	assert.ok(!fcpArrRuleSatisfied(resize, card));
	// a form outside the subset compares by exact string
	assert.ok(fcpArrRuleSatisfied('command description 0x85 (D4)', ['command description 0x85 (D4)']));
	assert.ok(!fcpArrRuleSatisfied('command description 0x85 (D4)', card));
	// the proprietary (b8) form stays whole
	const prop = fcpArrRuleEncode({ kind: 'bits', am: 0x81, scs: [ALW] });
	assert.ok(fcpArrRuleSatisfied(prop, [prop]));
	assert.ok(!fcpArrRuleSatisfied(prop, [line(0x01, [ALW])]));
});

test('the access-rules editor renders structured rows', () => {
	global.t = s => s;
	const r = { fciMode: 'exact', accessRules: { expected: [
		'AM 0x01 (READ/SEARCH (EF) / DELETE FILE child (DF)): always',
		'RESIZE FILE (AM_DO 0x84, INS 0xD4): never',
		'AM 0x02 (UPDATE/ERASE (EF) / CREATE FILE EF (DF)): (PIN app1 (verify) OR PIN app2 (verify))',
	] } };
	// collapsed by default: the header + toggle carry the rule count, no rows
	_profilerArrOpen = {};
	const closed = profilerRenderAccessRulesEditor(3, r);
	assert.ok(closed.includes('profilerArrToggleOpen(3)'), closed);
	assert.ok(closed.includes('Check access rules (3)'), closed);
	assert.ok(!closed.includes('profilerArrToggleBit(3,0,1'), closed);
	assert.ok(!closed.includes('profilerArrAddRule(3)'), closed);
	// expanded: structured rows
	_profilerArrOpen = { 3: true };
	const out = profilerRenderAccessRulesEditor(3, r);
	// the READ bit is checked; the condition select shows always
	assert.ok(out.includes('type="checkbox" checked onchange="profilerArrToggleBit(3,0,1,this.checked)"'), out);
	assert.ok(out.includes('<option value="always" selected>always</option>'), out);
	assert.ok(out.includes('<option value="key:10">ADM1</option>'), out);
	// the RESIZE row uses the command form, not bits
	assert.ok(out.includes('<option value="resize" selected>RESIZE FILE</option>'), out);
	// the template rule is raw and not editable
	assert.ok(out.includes('raw: AM 0x02'), out);
	assert.ok(!out.includes('profilerArrToggleBit(3,2'), out);
	// the preview lines and the + rule button are present
	assert.ok(out.includes('RESIZE FILE (AM_DO 0x84, INS 0xD4): never'), out);
	assert.ok(out.includes('profilerArrAddRule(3)'), out);
	// None hides the whole block (no toggle, no body)
	const none = profilerRenderAccessRulesEditor(3, { ...r, accessRules: { ...r.accessRules, enabled: false } });
	assert.ok(none.includes('Check access rules'), none);
	assert.ok(!none.includes('profilerArrToggleOpen'), none);
	assert.ok(!none.includes('profilerArrAddRule'), none);
	// a rule without accessRules starts hidden too (Check enables it)
	const absent = profilerRenderAccessRulesEditor(4, { fciMode: 'type_size', accessRules: null });
	assert.ok(!absent.includes('profilerArrToggleOpen'), absent);
	assert.ok(!absent.includes('profilerArrAddRule'), absent);
	// an enabled but empty block shows the capture hint and + rule
	_profilerArrOpen = { 4: true };
	const empty = profilerRenderAccessRulesEditor(4, { fciMode: 'type_size', accessRules: { expected: [] } });
	assert.ok(empty.includes('profilerArrAddRule(4)'), empty);
	assert.ok(!empty.includes(' disabled'), empty);
	_profilerArrOpen = {};
	// Check opens the block, None hides it
	assert.ok(html.includes('_profilerArrOpen[i] = on;'), 'the radio drives the visibility');
	// a fresh draft resets the open blocks and the bulk selection
	assert.ok(html.includes("_profilerArrOpen = {};\n\t_profilerRuleSel = new Set();\n\t_profilerBulkMsg = '';"),
		'profilerEdit resets the blocks and the selection');
	delete global.t;
});

test('the access-rules Match selector switches to per-operation Contains', () => {
	global.t = s => s;
	const r = { fciMode: 'type_size', accessRules: { expected: [
		'AM 0x01 (READ/SEARCH (EF) / DELETE FILE child (DF)): always'] } };
	_profilerArrOpen = { 3: true };
	const exact = profilerRenderAccessRulesEditor(3, r);
	assert.ok(exact.includes('profilerSetAccessRulesMode(3,this.value)'), exact);
	assert.ok(exact.includes('<option value="exact" selected>Exact</option>'), exact);
	assert.ok(exact.includes('<option value="contains">Contains (per operation)</option>'), exact);
	assert.ok(!exact.includes('\u00b7 per operation'), exact);
	const contains = profilerRenderAccessRulesEditor(3, { ...r,
		accessRules: { ...r.accessRules, mode: 'contains' } });
	assert.ok(contains.includes('<option value="contains" selected>Contains (per operation)</option>'), contains);
	assert.ok(contains.includes('Check access rules (1) \u00b7 per operation'), contains);
	// the collapsed header carries the mode badge too
	_profilerArrOpen = {};
	const closed = profilerRenderAccessRulesEditor(3, { ...r,
		accessRules: { ...r.accessRules, mode: 'contains' } });
	assert.ok(closed.includes('\u00b7 per operation'), closed);
	// None hides the selector, an empty block has none
	const none = profilerRenderAccessRulesEditor(3, { ...r,
		accessRules: { ...r.accessRules, enabled: false } });
	assert.ok(!none.includes('profilerSetAccessRulesMode'), none);
	_profilerArrOpen = { 4: true };
	const empty = profilerRenderAccessRulesEditor(4, { fciMode: 'type_size', accessRules: { expected: [] } });
	assert.ok(!empty.includes('profilerSetAccessRulesMode'), empty);
	_profilerArrOpen = {};
	delete global.t;
});

test('the access-rule open state survives rule deletion', () => {
	assert.deepStrictEqual(profilerArrShiftOpen({ 0: true, 2: true, 3: true }, 1), { 0: true, 1: true, 2: true });
	assert.deepStrictEqual(profilerArrShiftOpen({ 0: true, 2: true, 3: true }, 2), { 0: true, 2: true });
	assert.deepStrictEqual(profilerArrShiftOpen({}, 0), {});
});

test('profilerResultAspects and the summary include Access rules', () => {
	const res = { checks: [
		{ label: 'exists', ok: true },
		{ label: 'fileType', ok: true },
		{ label: 'accessRules', ok: false, expected: ['x'], actual: ['y'], missing: ['x'], extra: ['y'] },
	]};
	const aspects = profilerResultAspects(res);
	assert.ok(aspects.some(a => a.key === 'Access rules' && !a.ok), JSON.stringify(aspects));
	const sum = profilerAspectSummary(aspects, true, s => s);
	assert.ok(sum.includes('Access rules'), sum);
});

test('profile validation accepts the access-rules field', () => {
	const base = { name: 'P', rules: [{ type: 'file', path: 'MF/7F20/6F07' }] };
	assert.strictEqual(profilerValidateProfile(base), null);
	assert.strictEqual(profilerValidateProfile({ ...base, rules: [{ type: 'file', path: 'MF/7F20/6F07',
		accessRules: { expected: ['AM 0x01: always'] } }] }), null);
	assert.ok(profilerValidateProfile({ ...base, rules: [{ type: 'file', path: 'MF/7F20/6F07',
		accessRules: { expected: 'nope' } }] }));
	assert.ok(profilerValidateProfile({ ...base, rules: [{ type: 'file', path: 'MF/7F20/6F07',
		accessRules: { expected: [1] } }] }));
	assert.strictEqual(profilerValidateProfile({ ...base, rules: [{ type: 'file', path: 'MF/7F20/6F07',
		accessRules: { expected: ['AM 0x01: always'], mode: 'exact' } }] }), null);
	assert.strictEqual(profilerValidateProfile({ ...base, rules: [{ type: 'file', path: 'MF/7F20/6F07',
		accessRules: { expected: ['AM 0x01: always'], mode: 'contains' } }] }), null);
	assert.ok(profilerValidateProfile({ ...base, rules: [{ type: 'file', path: 'MF/7F20/6F07',
		accessRules: { expected: ['AM 0x01: always'], mode: 'partial' } }] }));
});

test('the access-rules report block marks missing and extra lines', () => {
	global.t = s => s;
	const html = profilerAccessRulesDiffHtml({ label: 'accessRules', ok: false,
		expected: ['A', 'B'], actual: ['B', 'C'], missing: ['A'], extra: ['C'] });
	assert.ok(html.includes('\u2212 A'), html);
	assert.ok(html.includes('\u2713 B'), html);
	assert.ok(html.includes('+ C'), html);
	const unres = profilerAccessRulesDiffHtml({ label: 'accessRules', ok: false, unresolved: true,
		expected: ['A'], actual: null, missing: [], extra: [],
		unresolvedRef: '2F0603', unresolvedReason: 'record out of range' });
	assert.ok(unres.includes('could not be resolved'), unres);
	assert.ok(unres.includes('2F0603'), 'the reference is named: ' + unres);
	assert.ok(unres.includes('record out of range'), unres);
	assert.ok(!unres.includes('no cached EF.ARR'), 'the generic note is gone: ' + unres);
	const noref = profilerAccessRulesDiffHtml({ label: 'accessRules', ok: false,
		expected: ['A'], actual: null, missing: ['A'], extra: [] });
	assert.ok(noref.includes('no EF.ARR reference'), noref);
	// contains: the mode note, no extra lines
	const cont = profilerAccessRulesDiffHtml({ label: 'accessRules', mode: 'contains', ok: false,
		expected: ['A'], actual: ['B'], missing: ['A'], extra: [] });
	assert.ok(cont.includes('Compared per operation; other card rules are ignored'), cont);
	assert.ok(cont.includes('\u2212 A'), cont);
	assert.ok(!cont.includes('+ B'), cont);
	delete global.t;
});

test('the custom FCI check matches per data object', async () => {
	const FCI = '621A82054221000F0583026F4F8A01058B032F06028802004B8801B0';
	const src = {
		select: async () => ({ name: 'EF.SAMPLE', file_type: 'linear_fixed', file_size: null,
			record_len: 6, num_of_rec: 2, fci_hex: FCI, exists: true }),
		read: async () => ({ success: false }),
	};
	const rule = dos => ({ type: 'file', path: 'MF/7F20/6F07', name: 'EF.SAMPLE',
		fileType: 'linear_fixed', recordLen: 6, numRecords: 2, fciMode: 'custom',
		fciHex: FCI, fciDos: dos });
	const run = dos => profilerRunRule(rule(dos), src);
	// exact value, the prefix form (the record number ignored) and the mask
	let r = await run([{ key: '82', mode: 'value', value: '4221000F05' },
		{ key: '8B', mode: 'value', value: '2F0602' }]);
	assert.strictEqual(r.status, 'pass', JSON.stringify(r.checks));
	const c0 = r.checks.find(c => c.label === 'fci');
	assert.strictEqual(c0.mode, 'custom');
	assert.deepStrictEqual(c0.dos.map(d => d.ok), [true, true]);
	// the type/size/record checks still run in the custom mode
	assert.ok(r.checks.some(c => c.label === 'recordLen' && c.ok), JSON.stringify(r.checks));
	r = await run([{ key: '8B', mode: 'value', value: '2F06' }]);
	assert.strictEqual(r.status, 'pass', JSON.stringify(r.checks));
	r = await run([{ key: '8B', mode: 'value', value: '2F06??' }]);
	assert.strictEqual(r.status, 'pass', JSON.stringify(r.checks));
	r = await run([{ key: '8B', mode: 'value', value: '2F07' }]);
	assert.strictEqual(r.status, 'fail');
	assert.deepStrictEqual(r.checks.find(c => c.label === 'fci').dos[0].actual, ['2F0602']);
	// present / absent
	r = await run([{ key: '83', mode: 'present' }, { key: 'A0', mode: 'absent' }]);
	assert.strictEqual(r.status, 'pass', JSON.stringify(r.checks));
	r = await run([{ key: 'A0', mode: 'present' }]);
	assert.strictEqual(r.status, 'fail');
	assert.deepStrictEqual(r.checks.find(c => c.label === 'fci').dos[0].actual, []);
	r = await run([{ key: '83', mode: 'absent' }]);
	assert.strictEqual(r.status, 'fail');
	// a duplicated tag: any occurrence satisfies, 'absent' needs none
	r = await run([{ key: '88', mode: 'value', value: '004B' }]);
	assert.strictEqual(r.status, 'pass', JSON.stringify(r.checks));
	r = await run([{ key: '88', mode: 'value', value: 'FFFF' }]);
	assert.strictEqual(r.status, 'fail');
	r = await run([{ key: '88', mode: 'absent' }]);
	assert.strictEqual(r.status, 'fail');
	// extras: ignored by default, failing with fciExtra
	r = await run([{ key: '82', mode: 'present' }]);
	assert.strictEqual(r.status, 'pass', JSON.stringify(r.checks));
	r = await profilerRunRule({ ...rule([{ key: '82', mode: 'present' }]), fciExtra: 'fail' }, src);
	assert.strictEqual(r.status, 'fail');
	assert.ok(r.checks.find(c => c.label === 'fci').extra.some(it => it.key === '8B'));
	// an empty list checks nothing
	r = await run([]);
	assert.ok(!r.checks.some(c => c.label === 'fci'), JSON.stringify(r.checks));
	// a nested A5 child is addressable
	const FCI_A5 = '621382054221000F0583026F4F8A0105A503800101';
	const a5src = { ...src, select: async () => ({ name: 'EF.SAMPLE', file_type: 'linear_fixed',
		record_len: 6, num_of_rec: 2, fci_hex: FCI_A5, exists: true }) };
	r = await profilerRunRule({ ...rule([{ key: 'A5/80', mode: 'value', value: '01' }]), fciHex: FCI_A5 }, a5src);
	assert.strictEqual(r.status, 'pass', JSON.stringify(r.checks));
	// fciExtra covers a listed template's children and a listed child's parent
	// (an unlisted sibling still fails)
	const FCI_A5T = '621682054221000F0583026F4F8A0105A506800101810102';
	const a5tsrc = { ...src, select: async () => ({ name: 'EF.SAMPLE', file_type: 'linear_fixed',
		record_len: 6, num_of_rec: 2, fci_hex: FCI_A5T, exists: true }) };
	r = await profilerRunRule({ ...rule([{ key: 'A5', mode: 'present' }]), fciHex: FCI_A5T, fciExtra: 'fail' }, a5tsrc);
	assert.strictEqual(r.status, 'fail');   // 82/83/8A are still extras
	assert.deepStrictEqual(r.checks.find(c => c.label === 'fci').extra.map(it => it.key), ['82', '83', '8A']);
	r = await profilerRunRule({ ...rule([{ key: 'A5/80', mode: 'present' }]), fciHex: FCI_A5T, fciExtra: 'fail' }, a5tsrc);
	assert.deepStrictEqual(r.checks.find(c => c.label === 'fci').extra.map(it => it.key), ['82', '83', '8A', 'A5/81']);
	// an unparseable FCI fails with the parse error
	const bad = { ...src, select: async () => ({ name: 'EF.SAMPLE', file_type: 'linear_fixed',
		record_len: 6, num_of_rec: 2, fci_hex: '62', exists: true }) };
	r = await profilerRunRule({ ...rule([{ key: '82', mode: 'present' }]), fciHex: '62' }, bad);
	assert.strictEqual(r.status, 'fail');
	assert.ok(r.checks.find(c => c.label === 'fci').parseError, JSON.stringify(r.checks));
});

test('a custom-mode profile is seeded with the captured FCI objects', () => {
	const snap = { files: [
		{ path: 'MF/2F06', name: 'EF.ARR', fileType: 'linear_fixed', recordLen: 6, numRecords: 2,
		  content: { kind: 'record', records: [{ num: 1, data: 'FFFF' },
			{ num: 2, data: '800101A40683010A950108' }] } },
		{ path: 'MF/7F20/6F07', name: 'EF.IMSI',
		  fciHex: '621A82054221000F0583026F4F8A01058B032F06028802004B8801B0' },
	]};
	const arrs = profilerSnapshotArr(snap);
	const rule = profilerBuildFileRuleFromSnapshot(snap.files[1], new Set(), null, 'custom', null, arrs);
	assert.ok(Array.isArray(rule.fciDos) && rule.fciDos.length >= 5, JSON.stringify(rule.fciDos));
	assert.deepStrictEqual(rule.fciDos[0], { key: '82', mode: 'value', value: '4221000F05' });
	assert.ok(rule.fciDos.some(d => d.key === '8B' && d.value === '2F0602'));
	// the other modes do not seed
	const exact = profilerBuildFileRuleFromSnapshot(snap.files[1], new Set(), null, 'exact', null, arrs);
	assert.strictEqual(exact.fciDos, undefined);
});

test('the custom-FCI editor renders the data object rows', () => {
	global.t = s => s;
	const r = { fciMode: 'custom', fciHex: '621A82054221000F0583026F4F8A01058B032F06028802004B8801B0',
		fciDos: [{ key: '82', mode: 'value', value: '4221000F05' },
			{ key: '88', mode: 'present' }, { key: 'A0', mode: 'absent' }] };
	const out = profilerRenderFciDosEditor(3, r);
	assert.ok(out.includes('Data objects (FCI) (3)'), out);
	assert.ok(out.includes('profilerFciDoSetKey(3,0,this.value)'), out);
	assert.ok(out.includes('<option value="present" selected>present</option>'), out);
	assert.ok(out.includes('<option value="absent" selected>absent</option>'), out);
	assert.ok(out.includes('value="4221000F05"'), out);
	assert.ok(out.includes('profilerSetFciExtra(3,this.value)'), out);
	assert.ok(out.includes('<option value="ignore" selected>ignore</option>'), out);
	assert.ok(out.includes('profilerFciDosAdd(3)'), out);
	assert.ok(out.includes('profilerFciDoRemove(3,2)'), out);
	// no value input on the present/absent rows
	assert.ok(!out.includes('profilerFciDoSetValue(3,1'), out);
	// the known-key datalist carries the names
	assert.ok(out.includes('<datalist id="profiler-fci-do-keys-3">'), out);
	assert.ok(out.includes('<option value="8B">Security attributes (referenced)</option>'), out);
	const fail = profilerRenderFciDosEditor(3, { ...r, fciExtra: 'fail' });
	assert.ok(fail.includes('<option value="fail" selected>fail</option>'), fail);
	// the load link only with a captured FCI and an empty list
	const empty = profilerRenderFciDosEditor(3, { ...r, fciDos: [] });
	assert.ok(empty.includes('profilerFciDosLoad(3)'), empty);
	assert.ok(empty.includes('No data objects listed'), empty);
	const noHex = profilerRenderFciDosEditor(3, { ...r, fciDos: [], fciHex: null });
	assert.ok(!noHex.includes('profilerFciDosLoad'), noHex);
	// the mode selector offers the custom mode (editor + scan dialog)
	assert.ok(html.includes('value="custom"\' + (fciMode === \'custom\''), 'the editor option');
	assert.ok(html.includes('data-l10n="Custom (per data object)"'), 'the scan dialog option');
	delete global.t;
});

test('switching a rule to Custom seeds the data objects from its FCI (v3.28.4)', () => {
	const FCI = '621A82054221000F0583026F4F8A01058B032F06028802004B8801B0';
	global.profilerRenderEditor = () => {};
	// a captured FCI with an empty list: the objects are seeded
	global.profilerDraft = { rules: [{ fciMode: 'exact', fciHex: FCI, fciDos: undefined }] };
	profilerUpdateRuleFciMode(0, 'custom');
	assert.strictEqual(global.profilerDraft.rules[0].fciMode, 'custom');
	const seeded = global.profilerDraft.rules[0].fciDos;
	assert.ok(Array.isArray(seeded) && seeded.length >= 5, JSON.stringify(seeded));
	assert.deepStrictEqual(seeded[0], { key: '82', mode: 'value', value: '4221000F05' });
	// an existing list is kept as it is
	const existing = [{ key: '82', mode: 'present' }];
	global.profilerDraft = { rules: [{ fciMode: 'exact', fciHex: FCI, fciDos: existing }] };
	profilerUpdateRuleFciMode(0, 'custom');
	assert.strictEqual(global.profilerDraft.rules[0].fciDos, existing);
	// no captured FCI: the list stays empty (rows are added by hand)
	global.profilerDraft = { rules: [{ fciMode: 'exact', fciHex: null, fciDos: undefined }] };
	profilerUpdateRuleFciMode(0, 'custom');
	assert.ok(!(global.profilerDraft.rules[0].fciDos || []).length);
	// switching away does not touch the list
	global.profilerDraft = { rules: [{ fciMode: 'custom', fciHex: FCI, fciDos: undefined }] };
	profilerUpdateRuleFciMode(0, 'exact');
	assert.ok(!(global.profilerDraft.rules[0].fciDos || []).length);
	delete global.profilerRenderEditor;
	delete global.profilerDraft;
});

test('the raw-FCI field is exact-mode-only (v3.28.4)', () => {
	// the custom mode shows its own editor: the raw FCI is only the source for
	// the data objects, never the expectation
	assert.ok(/if \(fciMode === 'exact'\) \{\n\t\thtml \+= '<div class="mb-2 flex gap-3 items-start">'/.test(html),
		'the FCI hex field must be gated to the exact mode');
	assert.ok(!/fciMode === 'exact' \|\| fciMode === 'custom'/.test(html),
		'the custom mode must not render the exact-mode FCI field');
	// the auto-seed lives in the mode updater
	assert.ok(/if \(value === 'custom' && !\(r\.fciDos \|\| \[\]\)\.length && r\.fciHex\)/.test(html),
		'the Custom switch must seed the data objects');
});

test('the custom FCI report block marks the expectations', () => {
	global.t = s => s;
	const out = profilerFciDosDiffHtml({ label: 'fci', mode: 'custom', ok: false, parseError: '',
		dos: [
			{ key: '82', name: 'File descriptor', mode: 'value', value: '4221000F05', ok: true, actual: ['4221000F05'] },
			{ key: '88', name: 'Short file identifier', mode: 'present', ok: false, actual: [] },
			{ key: 'A0', name: '', mode: 'absent', ok: false, actual: ['01'] },
		],
		extra: [{ key: '8B', name: 'Security attributes (referenced)', value: '2F0602' }] });
	assert.ok(out.includes('\u2713 82 (File descriptor) = 4221000F05'), out);
	assert.ok(out.includes('\u2212 88 (Short file identifier): must be present \u2014 not found'), out);
	assert.ok(out.includes('\u2212 A0: must be absent \u2014 the card has: 01'), out);
	assert.ok(out.includes('+ 8B (Security attributes (referenced)) = 2F0602'), out);
	const perr = profilerFciDosDiffHtml({ label: 'fci', mode: 'custom', ok: false,
		parseError: 'Truncated at offset 1', dos: [], extra: [] });
	assert.ok(perr.includes('the FCI could not be parsed: Truncated at offset 1'), perr);
	delete global.t;
});

test('the custom FCI aspects stay separate from the exact one', () => {
	const aspects = profilerResultAspects({ checks: [
		{ label: 'fci', mode: 'custom', ok: false, dos: [], extra: [] },
		{ label: 'recordLen', ok: true },
	]});
	assert.ok(aspects.some(a => a.key === 'FCI (custom)' && !a.ok), JSON.stringify(aspects));
	assert.ok(aspects.some(a => a.key === 'records'), JSON.stringify(aspects));
});

test('profile validation accepts the custom FCI fields', () => {
	const base = { name: 'P', rules: [{ type: 'file', path: 'MF/7F20/6F07', fciMode: 'custom',
		fciDos: [{ key: '82', mode: 'value', value: '4221000F05' },
			{ key: '88', mode: 'present' }, { key: 'A0', mode: 'absent' },
			{ key: 'A5/80', mode: 'value', value: '01' }] }] };
	const withRule = f => ({ ...base, rules: [{ ...base.rules[0], ...f }] });
	assert.strictEqual(profilerValidateProfile(base), null);
	assert.strictEqual(profilerValidateProfile(withRule({ fciExtra: 'fail' })), null);
	assert.strictEqual(profilerValidateProfile(withRule({ fciExtra: 'ignore' })), null);
	assert.ok(profilerValidateProfile(withRule({ fciMode: 'bogus' })));
	assert.ok(profilerValidateProfile(withRule({ fciDos: 'nope' })));
	assert.ok(profilerValidateProfile(withRule({ fciDos: [{ key: 'ZZ', mode: 'value', value: '01' }] })));
	assert.ok(profilerValidateProfile(withRule({ fciDos: [{ key: '82', mode: 'nope' }] })));
	assert.ok(profilerValidateProfile(withRule({ fciDos: [{ key: '82', mode: 'value', value: 'Z' }] })));
	assert.ok(profilerValidateProfile(withRule({ fciExtra: 'nope' })));
});

test('pysimFsInfoHtml embeds the symbolic name in the FCI border', () => {
	global.t = s => s;
	const hex = '6212800200098202412183026F078A0105880110';
	// no name -> bordered container without a legend
	const plain = pysimFsInfoHtml({ fid: '6f07', file_type: 'transparent', file_size: 9, fci_hex: hex });
	assert.ok(plain.includes('<fieldset'), plain);
	assert.ok(!plain.includes('<legend'), plain);
	// the legend text is escaped
	const evil = pysimFsInfoHtml({ fid: '6f07', fci_hex: hex }, '<b>x</b>');
	assert.ok(evil.includes('&lt;b&gt;x&lt;/b&gt;'), evil);
	assert.ok(!evil.includes('<b>x</b>'), evil);
	delete global.t;
});

test('pysimFsInfoHtml omits the FCI block without fci_hex and skips null fields', () => {
	global.t = s => s;
	const out = pysimFsInfoHtml({ fid: '6f07', file_type: 'transparent', file_size: null, record_len: null, num_of_rec: undefined, fci_hex: null }, 'EF.IMSI');
	assert.ok(out.includes('FID: 6F07'), out);
	assert.ok(!out.includes('Size:'), out);
	assert.ok(!out.includes('Record length:'), out);
	assert.ok(!out.includes('Record count:'), out);
	assert.ok(!out.includes('Decoded FCI'), out);
	assert.ok(!out.includes('<fieldset'), out);
	assert.ok(!out.includes('<legend'), out);
	assert.strictEqual(pysimFsInfoHtml(null), '');
	delete global.t;
});

test('profilerFciPreviewItems renders decoded items and degrades gracefully', () => {
	global.t = s => s;
	const full = profilerFciPreviewItems(FCP_TRANSPARENT);
	assert.ok(full.includes('File size: '));
	assert.ok(full.includes('6F07 · Short file identifier: 2'));
	assert.ok(!full.includes('<div>Short file identifier:'), 'SFI is merged, not a separate row');
	const noSize = profilerFciPreviewItems(FCP_TRANSPARENT, { hideFileSize: true });
	assert.ok(!noSize.includes('File size: '));
	assert.ok(noSize.includes('6F07 · Short file identifier: 2'));
	assert.ok(profilerFciPreviewItems('not hex').includes('Decode failed'));
	assert.strictEqual(profilerFciPreviewItems(''), '');
	delete global.t;
});

test('profilerFciInput stores the edited FCI and re-decodes the preview', () => {
	global.t = s => s;
	global.profilerDraft = { rules: [{ fciHex: '', fciMode: 'exact' }] };
	const el = { innerHTML: '' };
	global.document = { getElementById: id => (id === 'profiler-fci-preview-0' ? el : null) };
	profilerFciInput(0, FCP_TRANSPARENT);
	assert.strictEqual(global.profilerDraft.rules[0].fciHex, FCP_TRANSPARENT);
	assert.ok(el.innerHTML.includes('File size: '));
	profilerFciInput(0, 'zz');
	assert.strictEqual(el.innerHTML, '');
	global.profilerDraft = null;
	delete global.document;
	delete global.t;
});

test('profilerRenderReport shows the decoded FCI diff for a raw fci mismatch', () => {
	global.t = s => s;
	global.pysimCustomFiles = [];
	const html = profilerRenderReport([
		{ path: 'MF/6F07', name: 'EF.IMSI', status: 'fail', checks: [
			{ label: 'fci', ok: false, expected: FCP_TRANSPARENT, actual: '62128002000A8202412183026F078A0105880110' },
		] },
	]);
	assert.ok(html.includes('FCI parameters'));
	assert.ok(html.includes('9 bytes'));
	assert.ok(html.includes('10 bytes'));
	assert.ok(html.includes('text-red-600'));
	delete global.t;
});

// --- partial/corrupt FCI decoding ---

test('fcpDecode reports truncation but keeps the TLVs parsed before it', () => {
	// outer declares 22 bytes (0x16) but only the 18-byte body is present
	const truncOuter = '6216' + FCP_TRANSPARENT.slice(4);
	const d1 = fcpDecode(truncOuter);
	assert.strictEqual(d1.ok, false);
	assert.match(d1.error, /TLV 62 declares 22 bytes, only 18 available/);
	assert.strictEqual(d1.items.find(it => it.key === '80').decoded, '9 bytes');

	// correct outer length, truncated inner TLV (82 declares 5 bytes, 2 present)
	const d2 = fcpDecode('620880020009820541 21'.replace(/ /g, ''));
	assert.strictEqual(d2.ok, false);
	assert.match(d2.error, /TLV 82 declares 5 bytes, only 2 available/);
	assert.strictEqual(d2.items.find(it => it.key === '80').decoded, '9 bytes');
	assert.ok(!d2.items.some(it => it.key === '82'));

	// truncated length field
	const d3 = fcpDecode('6281');
	assert.strictEqual(d3.ok, false);
	assert.match(d3.error, /truncated length field/);
	assert.strictEqual(d3.items.length, 0);

	// truncated inner A5 sub-TLV reports the context
	const d4 = fcpDecode('620A82024121A50488050102');
	assert.strictEqual(d4.ok, false);
	assert.match(d4.error, /In A5: TLV 88 declares 5 bytes, only 2 available/);
});

test('profilerFciPreviewItems shows decoded data plus an explicit failure note', () => {
	global.t = s => s;
	const trunc = '6216' + FCP_TRANSPARENT.slice(4);
	const html = profilerFciPreviewItems(trunc);
	assert.ok(html.includes('File size: '), html);
	assert.ok(html.includes('Decode failed'), html);
	assert.ok(html.includes('declares 22 bytes'), html);
	// empty input renders nothing; garbage reports the failure
	assert.strictEqual(profilerFciPreviewItems(''), '');
	assert.ok(profilerFciPreviewItems('not hex').includes('Decode failed'));
	delete global.t;
});

test('fcpDiffHtml appends decode-failure notes for corrupt sides', () => {
	global.t = s => s;
	const trunc = '6216' + FCP_TRANSPARENT.slice(4);
	const html = fcpDiffHtml(trunc, FCP_TRANSPARENT);
	assert.ok(html.includes('FCI parameters'), html);
	assert.ok(html.includes('9 bytes'));
	assert.ok(html.includes('expected: ') && html.includes('TLV 62 declares 22 bytes'));
	// both sides empty -> nothing rendered
	assert.strictEqual(fcpDiffHtml('', ''), '');
	delete global.t;
});

test('profilerScanToggleAll / profilerScanIgnoreAllState manage the ignore checkboxes', () => {
	const boxes = [{ checked: true }, { checked: false }, { checked: true }];
	const header = { checked: false, indeterminate: false };
	global.document = {
		querySelectorAll: sel => (sel === '#profiler-scan-ignore input[data-ignore-fid]' ? boxes : []),
		getElementById: id => (id === 'profiler-scan-ignore-all' ? header : null),
	};

	profilerScanIgnoreAllState();
	assert.strictEqual(header.checked, false);
	assert.strictEqual(header.indeterminate, true);

	boxes[1].checked = true;
	profilerScanIgnoreAllState();
	assert.strictEqual(header.checked, true);
	assert.strictEqual(header.indeterminate, false);

	profilerScanToggleAll(false);
	assert.ok(boxes.every(b => !b.checked));
	profilerScanIgnoreAllState();
	assert.strictEqual(header.checked, false);
	assert.strictEqual(header.indeterminate, false);

	profilerScanToggleAll(true);
	assert.ok(boxes.every(b => b.checked));
	profilerScanIgnoreAllState();
	assert.strictEqual(header.checked, true);
	assert.strictEqual(header.indeterminate, false);

	delete global.document;
});

// --- card snapshots ---

test('decIccid decodes nibble-swapped EF.ICCID digits and strips F padding', () => {
	assert.strictEqual(decIccid('980711090000640090F8'), '8970119000004600098');
	assert.strictEqual(decIccid('98103254769810325476'), '89012345678901234567');
	assert.strictEqual(decIccid('98 07 11 09 00 00 64 00 90 f8'), '8970119000004600098');
	assert.strictEqual(decIccid(''), '');
});

test('profilerSnapshotIccid finds EF.ICCID by name or FID and handles null cases', () => {
	const hex = '980711090000640090F8';
	assert.strictEqual(
		profilerSnapshotIccid([{ path: 'MF/2FE2', name: 'EF.ICCID', content: { kind: 'transparent', data: hex } }]),
		'8970119000004600098');
	assert.strictEqual(
		profilerSnapshotIccid([{ path: 'MF/6F07', name: 'x', content: { kind: 'transparent', data: hex } }]),
		null);
	assert.strictEqual(
		profilerSnapshotIccid([{ path: 'MF/2FE2', name: 'EF.ICCID', content: null }]),
		null);
	assert.strictEqual(profilerSnapshotIccid([]), null);
});

test('profilerValidateSnapshot checks name and files array', () => {
	assert.strictEqual(profilerValidateSnapshot(null), 'Not an object');
	assert.strictEqual(profilerValidateSnapshot({ name: 'x' }), 'Missing files array');
	assert.strictEqual(profilerValidateSnapshot({ name: 'x', files: 'nope' }), 'Missing files array');
	assert.strictEqual(profilerValidateSnapshot({ files: [] }), 'Missing name');
	assert.strictEqual(profilerValidateSnapshot({ name: 'x', files: [null] }), 'Invalid file entry');
	assert.strictEqual(profilerValidateSnapshot({ name: 'x', files: [{}] }), 'File entry missing path');
	assert.strictEqual(profilerValidateSnapshot({ name: 'x', files: [{ path: 'MF/6F07' }] }), null);
});

test('profilerBuildSnapshotFile captures exact contents for everything readable', async () => {
	// transparent file (IMSI) is captured exactly, no mask
	mockFetch({
		'/api/select': () => ({ name: 'EF.IMSI', fid: '6F07', file_type: 'transparent', file_size: 9, record_len: null, num_of_rec: null, fci_hex: '6212', exists: true }),
		'/api/read': () => ({ success: true, data: '082905911234567890' }),
	});
	const f = await profilerBuildSnapshotFile('MF/6F07', { fid: '6f07', name: 'EF.IMSI' });
	assert.strictEqual(f.name, 'EF.IMSI');
	assert.strictEqual(f.fileType, 'transparent');
	assert.strictEqual(f.fileSize, 9);
	assert.strictEqual(f.fciHex, '6212');
	assert.deepStrictEqual(f.content, { kind: 'transparent', data: '082905911234567890' });

	// record file
	mockFetch({
		'/api/select': () => ({ name: 'EF.ADN', fid: '6F3A', file_type: 'linear_fixed', file_size: null, record_len: 2, num_of_rec: 2, fci_hex: '620E', exists: true }),
		'/api/read': () => ({ success: true, records: [{ num: 1, data: 'AA' }, { num: 2, data: 'BB' }] }),
	});
	const r = await profilerBuildSnapshotFile('MF/7F20/6F3A', { fid: '6F3A', name: 'EF.ADN' });
	assert.strictEqual(r.recordLen, 2);
	assert.strictEqual(r.numRecords, 2);
	assert.deepStrictEqual(r.content, { kind: 'record', records: [{ num: 1, data: 'AA' }, { num: 2, data: 'BB' }] });

	// unreadable -> content null, metadata kept
	mockFetch({
		'/api/select': () => ({ name: 'EF.Kc', fid: '6F20', file_type: 'transparent', file_size: 9, record_len: null, num_of_rec: null, fci_hex: '620A', exists: true }),
		'/api/read': () => ({ success: false, sw: '6982' }),
	});
	const u = await profilerBuildSnapshotFile('MF/7F20/6F20', { fid: '6F20', name: 'EF.Kc' });
	assert.strictEqual(u.content, null);
	assert.strictEqual(u.fileSize, 9);
});

test('profilerBuildSnapshotFile takes the inferred size from the read', async () => {
	mockFetch({
		'/api/select': () => ({ name: 'EF.ICCID', fid: '2FE2', file_type: 'transparent', file_size: null, record_len: null, num_of_rec: null, fci_hex: null, exists: true }),
		'/api/read': () => ({ success: true, data: '980711090000640090F8', size_inferred: true }),
	});
	const f = await profilerBuildSnapshotFile('MF/2FE2', { fid: '2FE2', name: 'EF.ICCID' });
	assert.strictEqual(f.fileSize, 10);
	assert.strictEqual(f.recordLen, null);
});

test('profilerBuildSnapshotFile takes the inferred record layout from the read', async () => {
	mockFetch({
		'/api/select': () => ({ name: 'EF.ARR', fid: '2F06', file_type: 'linear_fixed', file_size: null, record_len: null, num_of_rec: null, fci_hex: null, exists: true }),
		'/api/read': () => ({ success: true, size_inferred: true, records: [
			{ num: 1, data: 'AABB' }, { num: 2, data: 'CCDD' }] }),
	});
	const f = await profilerBuildSnapshotFile('MF/2F06', { fid: '2F06', name: 'EF.ARR' });
	assert.strictEqual(f.numRecords, 2);
	assert.strictEqual(f.recordLen, 2);
	assert.strictEqual(f.fileSize, null);
});

test('profilerScanCard snapshot mode builds snapshot entries with ICCID', async () => {
	global.pysimCustomFiles = [];
	global.pysimFetch = async (path, body) => {
		if (path === '/api/tree') return { exists: true, name: 'MF', children: [
			{ name: 'EF.ICCID', fid: '2fe2', isDir: false },
			{ name: 'EF.IMSI', fid: '6f07', isDir: false },
		] };
		if (path === '/api/select') {
			const fid = body.path.split('/').pop();
			if (fid === '2FE2') return { name: 'EF.ICCID', fid: '2FE2', file_type: 'transparent', file_size: 10, record_len: null, num_of_rec: null, fci_hex: '620E', exists: true };
			return { name: 'EF.IMSI', fid: '6F07', file_type: 'transparent', file_size: 9, record_len: null, num_of_rec: null, fci_hex: '6212', exists: true };
		}
		if (path === '/api/read') {
			return body.path.endsWith('2FE2')
				? { success: true, data: '980711090000640090F8' }
				: { success: true, data: '082905911234567890' };
		}
		throw new Error('unexpected ' + path);
	};
	const files = (await profilerScanCard(new Set(), new Set(), 'exact', undefined, new Set(), 'snapshot')).rules;
	assert.strictEqual(files.length, 2);
	assert.ok(!files[0].fciMode, 'snapshot entries carry no FCI mode');
	assert.strictEqual(profilerSnapshotIccid(files), '8970119000004600098');
	// IMSI captured exactly (no mask)
	assert.strictEqual(files.find(f => f.name === 'EF.IMSI').content.data, '082905911234567890');
	delete global.pysimCustomFiles;
});

test('profilerScanCard walks nested dirs with their parent path, not their own segment', async () => {
	global.pysimCustomFiles = [];
	const treeCalls = [];
	global.pysimFetch = async (path, body) => {
		if (path === '/api/tree') {
			treeCalls.push(body);
			if (body.name === 'MF') return { exists: true, name: 'MF', children: [
				{ name: 'EF.DIR', fid: '2f00', isDir: false },
				{ name: 'DF.GSM', fid: '7f20', isDir: true },
			] };
			if (body.name === 'DF.GSM') return { exists: true, name: 'DF.GSM', children: [
				{ name: 'EF.ADN', fid: '6f3a', isDir: false },
			] };
			throw new Error('unexpected tree ' + body.name);
		}
		if (path === '/api/select') return { name: 'X', fid: '0000', file_type: 'transparent', file_size: 1, record_len: null, num_of_rec: null, exists: true };
		if (path === '/api/read') return { success: true, data: 'AA' };
		throw new Error('unexpected ' + path);
	};
	const files = (await profilerScanCard(new Set(), new Set(), 'type', undefined, new Set(), 'snapshot')).rules;
	// MF root has no parent; DF.GSM must be looked up under MF, not under itself
	assert.deepStrictEqual(treeCalls.map(b => b.parent_path), [undefined, ['MF']]);
	assert.deepStrictEqual(files.map(f => f.path).sort(), ['MF/2F00', 'MF/7F20/6F3A']);
	delete global.pysimCustomFiles;
});

test('a snapshot scan lists a refused contents read as unreadable', async () => {
	// live reproduction (v4.6.0 review): EF.SUME exists and /api/read answers
	// 6982, but the snapshot branch discarded the failure - the creation report
	// showed "Unreadable files 0" (the profile path listed it).
	global.pysimCustomFiles = [];
	let selectSize = 1;
	const filesByTree = () => {
		global.pysimFetch = async (path, body) => {
			if (path === '/api/tree') {
				if (body.name === 'MF') return { exists: true, name: 'MF', children: [
					{ name: 'DF.GSM', fid: '7f20', isDir: true }] };
				if (body.name === 'DF.GSM') return { exists: true, name: 'DF.GSM', children: [
					{ name: 'EF.SUME', fid: '6f54', isDir: false }] };
				throw new Error('unexpected tree ' + body.name);
			}
			if (path === '/api/select') return { name: 'EF.SUME', fid: '6F54',
				file_type: 'transparent', file_size: selectSize, record_len: null,
				num_of_rec: null, exists: true, fci_hex: '6203820101' };
			if (path === '/api/read') return readAnswer();
			throw new Error('unexpected ' + path);
		};
	};
	let readAnswer = () => ({ success: false, sw: '6982',
		error: 'security status not satisfied' });
	global.t = s => s;
	try {
		filesByTree();
		let scan = await profilerScanCard(new Set(), new Set(), 'exact',
			undefined, new Set(), 'snapshot');
		assert.deepStrictEqual(scan.stats.unreadable, [{ path: 'MF/7F20/6F54',
			sw: '6982', error: 'security status not satisfied' }]);
		const summary = profilerCreateSnapshotSummaryHtml(scan.stats);
		assert.ok(summary.includes('Unreadable files') && summary.includes('>1<'), summary);
		const lists = profilerIssueBlocksHtml(scan.stats);
		assert.ok(lists.includes('Unreadable files (1)'), lists);
		assert.ok(lists.includes('MF/7F20/6F54') && lists.includes('SW 6982'), lists);
		// a *successful* read of a zero-length file is not unreadable
		selectSize = 0;
		readAnswer = () => ({ success: true, data: '' });
		filesByTree();
		scan = await profilerScanCard(new Set(), new Set(), 'exact',
			undefined, new Set(), 'snapshot');
		assert.deepStrictEqual(scan.stats.unreadable, []);
		assert.strictEqual(scan.rules[0].fileSize, 0);
		assert.strictEqual(scan.rules[0].content, null);
		// a thrown read is listed with its message
		selectSize = 1;
		readAnswer = () => { throw new Error('card went away'); };
		filesByTree();
		scan = await profilerScanCard(new Set(), new Set(), 'exact',
			undefined, new Set(), 'snapshot');
		assert.deepStrictEqual(scan.stats.unreadable, [{ path: 'MF/7F20/6F54',
			sw: '', error: 'card went away' }]);
	} finally {
		delete global.pysimFetch;
		delete global.pysimCustomFiles;
		delete global.t;
	}
});

// The Files tab DOM the pill switch touches: every panel is an element whose
// `hidden` class the switch toggles, and the five pills are real buttons.
function filesDom() {
	const els = {};
	const el = id => {
		if (!els[id]) {
			els[id] = { hidden: false, value: '',
				classList: { toggle(cls, on) { if (cls === 'hidden') els[id].hidden = on; } } };
		}
		return els[id];
	};
	const btns = ['files', 'services', 'custom', 'profiles', 'snapshots'].map(name => ({
		dataset: { filesSub: name },
		classList: { _c: new Set(), toggle(c, on) { if (on) this._c.add(c); else this._c.delete(c); } },
	}));
	global.document = {
		querySelectorAll: sel => (sel === '.files-subtab' ? btns : []),
		getElementById: el,
	};
	global.setHelpAnchor = () => {};
	// the pill's side effects (the tree fit and the two cardless renders)
	global.pysimFsFitTree = () => {};
	global.pysimServicesOpen = () => {};
	global.pysimCustomRender = () => {};
	global.profilerRenderSnapshotList = () => {};
	return { els, btns };
}

function filesDomCleanup() {
	delete global.document;
	delete global.setHelpAnchor;
	delete global.pysimFsFitTree;
	delete global.pysimServicesOpen;
	delete global.pysimCustomRender;
	delete global.profilerRenderList;
	delete global.profilerRenderSnapshotList;
	delete global.profilerSave;
}

test('filesSwitchSubtab handles all five pills, an unknown value -> files', () => {
	const { els, btns } = filesDom();
	global.profilerRenderList = () => {};
	global.snapshots = [];
	try {
		filesSwitchSubtab('services');
		assert.strictEqual(_filesSub, 'services');
		assert.strictEqual(els['pysim-sub-services'].hidden, false);
		assert.strictEqual(els['pysim-sub-files'].hidden, true);
		assert.strictEqual(els['pysim-cf-panel'].hidden, true);
		assert.ok(btns[1].classList._c.has('bg-blue-600'));
		assert.ok(btns[0].classList._c.has('bg-gray-200'));

		filesSwitchSubtab('custom');
		assert.strictEqual(els['pysim-cf-panel'].hidden, false);
		assert.ok(btns[2].classList._c.has('bg-blue-600'));

		// a profiler pill shows the list and its own sub-panel
		filesSwitchSubtab('profiles');
		assert.strictEqual(els['profiler-list'].hidden, false);
		assert.strictEqual(els['profiler-editor'].hidden, true);
		assert.strictEqual(els['profiler-list-profiles'].hidden, false);
		assert.strictEqual(els['profiler-list-snapshots'].hidden, true);
		assert.strictEqual(els['pysim-sub-files'].hidden, true);
		assert.ok(btns[3].classList._c.has('bg-blue-600'));

		filesSwitchSubtab('snapshots');
		assert.strictEqual(els['profiler-list-profiles'].hidden, true);
		assert.strictEqual(els['profiler-list-snapshots'].hidden, false);
		assert.ok(btns[4].classList._c.has('bg-blue-600'));
		assert.ok(btns[3].classList._c.has('bg-gray-200'));

		// back to the tree hides the profiler blocks
		filesSwitchSubtab('files');
		assert.strictEqual(els['pysim-sub-files'].hidden, false);
		assert.strictEqual(els['profiler-list'].hidden, true);
		assert.strictEqual(els['profiler-list-profiles'].hidden, true);

		// a legacy / unknown name folds onto the default pill
		filesSwitchSubtab('cmd');
		assert.strictEqual(_filesSub, 'files');
		assert.strictEqual(els['pysim-sub-files'].hidden, false);
	} finally {
		filesDomCleanup();
		delete global.snapshots;
	}
});

test('the Files pill switch never resets the profiler view', () => {
	const { els } = filesDom();
	global.profilerRenderList = () => {};
	global.snapshots = [];
	try {
		// an unsaved editor is open on the Profiles pill
		_filesSub = 'profiles'; profilerView = 'editor'; profilerEditId = 'P';
		filesPanelsApply();
		assert.strictEqual(els['profiler-editor'].hidden, false);
		// a switch to another pill hides it but keeps the view (and the id)
		filesSwitchSubtab('files');
		assert.strictEqual(profilerView, 'editor');
		assert.strictEqual(profilerEditId, 'P');
		assert.strictEqual(els['profiler-editor'].hidden, true);
		// returning to the pill re-shows the editor that was left
		filesSwitchSubtab('profiles');
		assert.strictEqual(els['profiler-editor'].hidden, false);
		assert.strictEqual(els['profiler-list'].hidden, true);
		assert.strictEqual(_filesSub, 'profiles');
		// Back to list shows that pill's list
		profilerSetView('list');
		assert.strictEqual(profilerView, 'list');
		assert.strictEqual(els['profiler-list'].hidden, false);
	} finally {
		filesDomCleanup();
		delete global.snapshots;
	}
});

test('Back to list and Save return to the current profiler pill list', () => {
	const { els } = filesDom();
	global.profilerRenderList = () => {};
	global.snapshots = [];
	global.profiles = [];
	global.profilerSave = () => {};
	try {
		// Back from a snapshot overlay: the Card snapshots list
		_filesSub = 'snapshots'; profilerView = 'snapshot'; snapshotViewId = 'N';
		profilerSetView('snapshot');
		assert.strictEqual(els['profiler-snapshot'].hidden, false);
		profilerBackToList();
		assert.strictEqual(profilerView, 'list');
		assert.strictEqual(_filesSub, 'snapshots');
		assert.strictEqual(els['profiler-list'].hidden, false);
		assert.strictEqual(els['profiler-list-snapshots'].hidden, false);
		assert.strictEqual(els['profiler-list-profiles'].hidden, true);

		// Save from the profile editor: the Profiles list
		_filesSub = 'profiles'; profilerView = 'editor'; profilerEditId = 'P';
		global.profilerDraft = { id: 'P', name: 'x', rules: [] };
		profilerSaveProfile();
		assert.strictEqual(profilerView, 'list');
		assert.strictEqual(_filesSub, 'profiles');
		assert.strictEqual(els['profiler-list-profiles'].hidden, false);
		assert.strictEqual(els['profiler-list-snapshots'].hidden, true);

		// a list reached while no profiler pill is active lands on Profiles
		_filesSub = 'files'; profilerView = 'editor';
		profilerSetView('list');
		assert.strictEqual(_filesSub, 'profiles');
		assert.strictEqual(els['profiler-list'].hidden, false);
	} finally {
		filesDomCleanup();
		delete global.snapshots;
		delete global.profiles;
		delete global.profilerDraft;
	}
});

// ---- the effective SFI and its checks (v4.5.0) ---------------------------
// TS 102 221 V18.4.0 §11.1.1.4.8 (p. 98): '88' length 1 carries the SFI in
// b8..b4 (b3..b1 zero), length 0 = not supported; without '88' the SFI is the
// FID's low 5 bits (§8.3: the code is 1..30).  The bench card's vectors:
// ADF.USIM/EF.IMSI '88 01 38' -> 7, ADF.USIM/EF.ARR '88 01 B8' -> 23,
// MF/7F10/5F3A/EF.ADN '88 01 50' -> 10, ADF.USIM/EF.SPN '88 00' -> null.

test('fcpSfiEffective decodes the 88 DO, its absence and the GSM form', () => {
	// explicit values (b8..b4, bits b3..b1 clear)
	assert.deepStrictEqual(fcpSfiEffective('62138202382183026F078A01058B032F0606880138', 'A0000000871002/6F07'),
		{ value: '07', source: 'explicit' });
	assert.deepStrictEqual(fcpSfiEffective('62138202382183026F068A01058B032F06068801B8', 'A0000000871002/6F06'),
		{ value: '17', source: 'explicit' });
	assert.deepStrictEqual(fcpSfiEffective('62138202382183024F3A8A01058B032F0606880150', 'MF/7F10/5F3A/4F3A'),
		{ value: '0A', source: 'explicit' });
	// length 0: "the SFI is not supported for the selected file"
	assert.deepStrictEqual(fcpSfiEffective('62138202382183026F468A01058B032F06068800', 'A0000000871002/6F46'),
		{ value: null, source: 'not-supported' });
	// absent: the FID's low 5 bits (the '83' DO, else the path's FID) - an EF
	// rule (Table 11.4); a DF/ADF FCP has no SFI (Table 11.3)
	assert.deepStrictEqual(fcpSfiEffective('62108202412183026F078A01058B032F0606', 'A0000000871002/6F07'),
		{ value: '07', source: 'derived' });
	assert.deepStrictEqual(fcpSfiEffective('6207820241218A0105', 'MF/7F10/5F3A/4F3A'),
		{ value: '1A', source: 'derived' });
	// DF/ADF descriptor (b6-b4 = 111, b3-b1 = 000) without '88': not supported,
	// never a FID-derived value
	assert.deepStrictEqual(fcpSfiEffective('6207820238218A0105', 'MF/7F10/5F3A/4F3A'),
		{ value: null, source: 'not-supported' });
	// neither an FCP nor a FID: unknown (the check reports unverifiable), with
	// the detail naming the actual cause
	assert.deepStrictEqual(fcpSfiEffective('6203820101', 'ADF.USIM/EF.IMSI'),
		{ value: null, source: 'unknown', detail: 'no-fid' });
	// a 2G SIM's TS 51 011 response is no FCP (that interface has no SFI);
	// "not supported" needs the known GSM form, otherwise it is unknown
	assert.deepStrictEqual(fcpSfiEffective('0000000164', 'MF/7F10/6F3A', 'gsm'),
		{ value: null, source: 'not-supported' });
	assert.deepStrictEqual(fcpSfiEffective('0000000164', 'MF/7F10/6F3A'),
		{ value: null, source: 'unknown', detail: 'not-fcp', body: '0000' });
	// a malformed 88 (b3..b1 set), an out-of-range value and a length > 1 are
	// unknown - they must not pass a null ("not supported") expectation - and
	// the detail names the cause with the raw value
	assert.deepStrictEqual(fcpSfiEffective('6203880139', 'MF/2FE2'),
		{ value: null, source: 'unknown', detail: 'malformed', raw: '39' });
	assert.deepStrictEqual(fcpSfiEffective('62038801F8', 'MF/2FE2'),
		{ value: null, source: 'unknown', detail: 'range', raw: 'F8' });
	assert.deepStrictEqual(fcpSfiEffective('620488020038', 'MF/2FE2'),
		{ value: null, source: 'unknown', detail: 'length', raw: '0038' });
	// a capture stores undefined for the unknown state
	assert.strictEqual(profilerSfiRuleValue(fcpSfiEffective('6203880139', 'MF/2FE2')), undefined);
	assert.strictEqual(profilerSfiRuleValue(fcpSfiEffective('62138202382183026F468A01058B032F06068800', 'MF/2FE2')), null);
});

test('both scan paths capture the effective SFI', async () => {
	const fci = '62138202382183026F078A01058B032F0606880138';
	const rule = profilerBuildFileRuleFromSnapshot({
		path: 'A0000000871002/6F07', name: 'EF.IMSI', fileType: 'transparent',
		fileSize: 9, recordLen: null, numRecords: null, fciHex: fci, content: null,
	}, new Set(), new Set(), 'type_size', new Set(), [], 'full');
	assert.strictEqual(rule.sfi, '07');
	// the live builder: /api/select's fci_hex feeds the same helper
	mockFetch({
		'/api/select': () => ({ name: 'EF.IMSI', fid: '6F07', file_type: 'transparent',
			file_size: 9, record_len: null, num_of_rec: null, exists: true, fci_hex: fci }),
		'/api/arr': () => ({ ok: false, arrs: [] }),
	});
	const live = await profilerBuildFileRule('A0000000871002/6F07', { fid: '6F07' },
		new Set(['6F07']), new Set(['EF.IMSI']), 'type_size_sfi');
	assert.strictEqual(live.sfi, '07');
});

test('the SFI setter stores a value or null (the input is 2 hex)', () => {
	global.profilerDraft = { rules: [{ type: 'file', path: 'MF/2FE2' }] };
	try {
		profilerUpdateRuleSfi(0, '0a');
		assert.strictEqual(global.profilerDraft.rules[0].sfi, '0A');
		profilerUpdateRuleSfi(0, '');
		assert.strictEqual(global.profilerDraft.rules[0].sfi, null);
	} finally {
		delete global.profilerDraft;
	}
});

test('type_size_sfi compares the effective SFI symmetrically', async () => {
	const fciExplicit = '62138202382183026F078A01058B032F0606880138';
	const fciZero = '62138202382183026F468A01058B032F06068800';
	const fciDerived = '62108202412183026F078A01058B032F0606';
	const fciBare = '6203820101';
	const src = fci => ({
		select: async () => ({ exists: true, file_type: 'transparent', file_size: 9,
			record_len: null, num_of_rec: null, fci_hex: fci }),
		read: async () => ({ success: false }),
		arrs: () => [],
	});
	const base = { type: 'file', path: 'A0000000871002/6F07', name: 'EF.IMSI',
		fileType: 'transparent', fileSize: 9, recordLen: null, numRecords: null,
		fciMode: 'type_size_sfi' };
	// equal explicit
	let res = await profilerRunRule({ ...base, sfi: '07' }, src(fciExplicit));
	assert.strictEqual(res.status, 'pass');
	let c = res.checks.find(x => x.label === 'sfi');
	assert.strictEqual(c.ok, true);
	assert.strictEqual(c.source, 'explicit');
	// a derived value that matches does not fail on the representation
	res = await profilerRunRule({ ...base, sfi: '07' }, src(fciDerived));
	assert.strictEqual(res.status, 'pass');
	assert.strictEqual(res.checks.find(x => x.label === 'sfi').source, 'derived');
	// a different value
	res = await profilerRunRule({ ...base, sfi: '08' }, src(fciExplicit));
	assert.strictEqual(res.status, 'fail');
	assert.strictEqual(res.checks.find(x => x.label === 'sfi').ok, false);
	// null (88 length 0 = not supported) is a state of its own
	res = await profilerRunRule({ ...base, sfi: null }, src(fciZero));
	assert.strictEqual(res.status, 'pass');
	res = await profilerRunRule({ ...base, sfi: '07' }, src(fciZero));
	assert.strictEqual(res.status, 'fail');
	// a legacy rule keeps sfi undefined: the check is skipped, no aspect
	res = await profilerRunRule({ ...base, sfi: undefined }, src(fciZero));
	assert.strictEqual(res.checks.some(x => x.label === 'sfi'), false);
	assert.strictEqual(res.status, 'pass');
	// neither an 88 nor a FID: unverifiable, not a silent pass
	res = await profilerRunRule({ ...base, path: 'ADF.USIM/EF.IMSI', sfi: '07' }, src(fciBare));
	assert.strictEqual(res.status, 'error');
	assert.strictEqual(res.checks.find(x => x.label === 'sfi').unverifiable, true);
	// the aspect marks it
	const aspects = profilerResultAspects(res);
	assert.ok(aspects.some(a => a.key === 'SFI' && !a.ok));
});

test('profilerValidateProfile keeps the SFI tri-state and unresolved blocks', () => {
	const p = rule => ({ name: 'P', rules: [Object.assign({ type: 'file', path: 'MF/2FE2' }, rule)] });
	assert.strictEqual(profilerValidateProfile(p({})), null);
	assert.strictEqual(profilerValidateProfile(p({ sfi: null })), null);
	assert.strictEqual(profilerValidateProfile(p({ sfi: '07' })), null);
	assert.strictEqual(profilerValidateProfile(p({ fciMode: 'type_size_sfi', sfi: '1A' })), null);
	// the effective SFI is 1..30 (hex 01..1E); 00/1F/38 are impossible
	assert.strictEqual(profilerValidateProfile(p({ sfi: '01' })), null);
	assert.strictEqual(profilerValidateProfile(p({ sfi: '1E' })), null);
	assert.match(profilerValidateProfile(p({ sfi: '00' })), /Invalid SFI/);
	assert.match(profilerValidateProfile(p({ sfi: '1F' })), /Invalid SFI/);
	assert.match(profilerValidateProfile(p({ sfi: '38' })), /Invalid SFI/);
	assert.match(profilerValidateProfile(p({ sfi: '7' })), /Invalid SFI/);
	assert.match(profilerValidateProfile(p({ sfi: '0x' })), /Invalid SFI/);
	assert.match(profilerValidateProfile(p({ fciMode: 'type_size_sfi ' })), /Invalid FCP\/FCI mode/);
	// an unresolved access-rules capture is kept as it is
	assert.strictEqual(profilerValidateProfile(p({
		accessRules: { expected: [], unresolved: true, ref: '6F0601', reason: 'no copy' },
	})), null);
	// a JSON round trip keeps every new field
	const profile = p({ fciMode: 'type_size_sfi', sfi: '07',
		accessRules: { expected: [], unresolved: true, ref: '6F0601', reason: 'no rules' } });
	const round = JSON.parse(JSON.stringify(profile));
	assert.strictEqual(profilerValidateProfile(round), null);
	assert.strictEqual(round.rules[0].sfi, '07');
	assert.strictEqual(round.rules[0].accessRules.unresolved, true);
});

test('the rule editor offers the SFI mode and its field', () => {
	const fn = /function profilerRenderRule\(i, r\)[\s\S]*?\n\}/.exec(html)[0];
	assert.ok(fn.includes('<option value="type_size_sfi"'), 'the mode option');
	assert.ok(fn.includes("t('Filetype + size + SFI (FCP)')"));
	assert.ok(/if \(fciMode === 'type_size_sfi'\) \{/.test(fn), 'the field is mode-gated');
	assert.ok(fn.includes('profilerUpdateRuleSfi('));
	assert.ok(fn.includes("t('SFI (2 hex)')"));
	assert.ok(fn.includes('maxlength="2"'));
	assert.ok(fn.includes("t('not checked')") && fn.includes("t('not supported')"),
		'the empty field names its two states');
});

test('the scan dialog offers the SFI mode and the access-rule selector', () => {
	assert.match(html, /<option value="type_size" selected data-l10n="Filetype \+ size \(FCP\)">/);
	assert.match(html, /<option value="type_size_sfi" data-l10n="Filetype \+ size \+ SFI \(FCP\)">/);
	assert.match(html, /id="profiler-scan-arr-mode"/);
	assert.match(html, /<option value="full" selected data-l10n="All decoded rules \(exact\)">/);
	assert.match(html, /<option value="rw" data-l10n="Read\/write only \(contains\)">/);
	assert.match(html, /<option value="none" data-l10n="None">None<\/option>/);
});

// ---- the access-rules capture modes and unresolved references (v4.5.0) ----
// 8B 03 6F06 01: record 1 of the DF's EF.ARR copy
const ARR_FCI = '621A82054221000F0583026F4F8A01058B036F06018802004B8801B0';

test('the access-rule capture selector filters and marks containment', () => {
	// one READ rule and one DELETE-only rule in the record
	// one record, two AM_DO/SC_DO pairs: READ always, then DELETE (self)
	const arrs = [{ fid: '6F06', path: 'MF/7F20/6F06', records: ['80010190008001409000'] }];
	const full = profilerArrCapture(ARR_FCI, arrs, 'MF/7F20/6F07', 'full');
	assert.strictEqual(full.expected.length, 2);
	assert.strictEqual(full.mode, undefined);
	const rw = profilerArrCapture(ARR_FCI, arrs, 'MF/7F20/6F07', 'rw');
	assert.strictEqual(rw.mode, 'contains');
	assert.deepStrictEqual(rw.expected, [full.expected[0]]);
	assert.strictEqual(profilerArrRuleIsRw(full.expected[0]), true);
	assert.strictEqual(profilerArrRuleIsRw(full.expected[1]), false);
	assert.strictEqual(profilerArrCapture(ARR_FCI, arrs, 'MF/7F20/6F07', 'none'), null);
	// no 8B at all: no block, whatever the mode
	assert.strictEqual(profilerArrCapture('620B8202382183026F4F8A0105', arrs, 'MF/7F20/6F07', 'full'), null);
});

test('an unresolved 8B reference is captured with its reason', () => {
	// no copy at all
	assert.deepStrictEqual(profilerArrCapture(ARR_FCI, [], 'MF/7F20/6F07', 'full'),
		{ expected: [], unresolved: true, ref: '6F0601', reason: 'no copy' });
	// the referenced record is out of range
	const rec9 = '621A82054221000F0583026F4F8A01058B036F06098802004B8801B0';
	assert.strictEqual(profilerArrCapture(rec9, [{ fid: '6F06', path: 'MF/7F20/6F06', records: ['8001019000'] }],
		'MF/7F20/6F07', 'full').reason, 'record out of range');
	// the record decodes to no rules
	assert.strictEqual(profilerArrCapture(ARR_FCI, [{ fid: '6F06', path: 'MF/7F20/6F06', records: [''] }],
		'MF/7F20/6F07', 'full').reason, 'no rules');
	// a malformed 8B (8B 02 6F06: a 4-nibble value)
	const malformed = '620F8202382183026F4F8A01058B026F06';
	const bad = profilerArrCapture(malformed, [], 'MF/7F20/6F07', 'full');
	assert.strictEqual(bad.reason, 'malformed');
	assert.strictEqual(bad.ref, '6F06');
});

test('the editor shows an unresolved capture as a read-only note', () => {
	global.t = s => s;
	_profilerArrOpen[0] = true;
	const rule = { type: 'file', path: 'MF/7F20/6F07', fciMode: 'type_size',
		accessRules: { expected: [], unresolved: true, ref: '6F0601', reason: 'no copy' } };
	try {
		global.profilerDraft = { rules: [rule] };
		const out = profilerRenderAccessRulesEditor(0, rule);
		assert.ok(out.includes('did not resolve'), out);
		assert.ok(out.includes('6F0601'), out);
		assert.ok(out.includes('no EF.ARR copy'), out);
		assert.ok(!out.includes('Captured when the profile is created'), out);
	} finally {
		delete global.profilerDraft;
		delete global.t;
		_profilerArrOpen[0] = false;
	}
});

test('an unresolved captured reference reports the check as unverifiable', async () => {
	global.t = s => s;
	const fci = '6213820238218A01058B032F0606';
	const src = {
		select: async () => ({ exists: true, file_type: 'transparent', file_size: 4,
			record_len: null, num_of_rec: null, fci_hex: fci }),
		read: async () => ({ success: false }),
		arrs: () => [],
	};
	const rule = { type: 'file', path: 'MF/7F20/6F07', name: 'EF.X',
		fileType: 'transparent', fileSize: 4, recordLen: null, numRecords: null,
		accessRules: { expected: [], unresolved: true, ref: '6F0601', reason: 'no copy' } };
	const res = await profilerRunRule(rule, src);
	assert.strictEqual(res.status, 'error');
	const c = res.checks.find(x => x.label === 'accessRules');
	assert.strictEqual(c.unresolved, true);
	assert.deepStrictEqual(c.expected, []);
	assert.strictEqual(c.unresolvedRef, '6F0601');
	assert.strictEqual(c.unresolvedReason, 'no copy');
	delete global.t;
});

test('the access-rules check resolves a DF on demand, deepest first', async () => {
	const FCI = '621A82054221000F0583026F4F8A01058B036F06018802004B8801B0';
	const copy = { fid: '6F06', path: 'A0000000871002/6F06', records: ['8001019000'] };
	const alw = fcpArrRules({ fid: '6F06', record: 1 }, [copy], 'A0000000871002/6F06').rules[0];
	const rule = { type: 'file', path: 'A0000000871002/6F07', name: 'EF.IMSI',
		fileType: 'transparent', fileSize: 4, recordLen: null, numRecords: null,
		accessRules: { expected: [alw] } };
	const src = (arrs, resolve) => ({
		select: async () => ({ exists: true, file_type: 'transparent', file_size: 4,
			record_len: null, num_of_rec: null, fci_hex: FCI }),
		read: async () => ({ success: false }),
		arrs: () => arrs,
		resolveArr: resolve,
	});
	// a cache miss: the file's own DF is asked, deepest first; one hit stops
	let calls = [];
	let res = await profilerRunRule(rule, src([], async df => {
		calls.push(df);
		return df === 'ADF.USIM' ? copy : null;
	}));
	assert.strictEqual(res.status, 'pass', JSON.stringify(res.checks));
	assert.deepStrictEqual(calls, ['ADF.USIM']);
	// a cache hit never calls the resolver
	calls = [];
	res = await profilerRunRule(rule, src([copy], async df => { calls.push(df); return null; }));
	assert.strictEqual(res.status, 'pass');
	assert.deepStrictEqual(calls, []);
	// no copy anywhere: walk up to MF, then unverifiable - the check carries
	// the file's own 8B reference and the resolver's reason (v4.6.0)
	calls = [];
	res = await profilerRunRule(rule, src([], async df => { calls.push(df); return null; }));
	assert.deepStrictEqual(calls, ['ADF.USIM', 'MF']);
	assert.strictEqual(res.status, 'error');
	const unresolvedCheck = res.checks.find(x => x.label === 'accessRules');
	assert.strictEqual(unresolvedCheck.unresolved, true);
	assert.strictEqual(unresolvedCheck.unresolvedRef, '6F0601');
	assert.strictEqual(unresolvedCheck.unresolvedReason, 'no copy');
});

test('pysimArrResolve relabels, merges and caches per card session', async () => {
	const calls = [];
	global.pysimFetch = async (path, body) => {
		calls.push({ path, body });
		return { ok: true, arr: { fid: '6F06', path: 'ADF.ISIM/6F06', record_len: 10,
			num_records: 1, records: ['8001019000'] } };
	};
	_pysimCardSession = 5;
	_pysimArrCache = { session: 5, arrs: [] };
	_pysimArrResolved = { session: null, byDf: {} };
	try {
		const copy = await pysimArrResolve('ADF.ISIM');
		assert.strictEqual(copy.path, 'ADF.ISIM/6F06');
		assert.deepStrictEqual(calls[0], { path: '/api/arr/resolve', body: { df: 'ADF.ISIM' } });
		// merged into the session cache once
		assert.strictEqual(_pysimArrCache.arrs.length, 1);
		// a second call is served from the per-session memo
		await pysimArrResolve('ADF.ISIM');
		assert.strictEqual(calls.length, 1);
		// a new card session re-reads
		_pysimCardSession = 6;
		_pysimArrCache = { session: 6, arrs: [] };
		await pysimArrResolve('ADF.ISIM');
		assert.strictEqual(calls.length, 2);
		// a miss is memoized too (one request per DF per session)
		global.pysimFetch = async () => ({ ok: false, arr: null });
		_pysimArrResolved = { session: 6, byDf: {} };
		assert.strictEqual(await pysimArrResolve('MF/1234'), null);
		assert.strictEqual(await pysimArrResolve('MF/1234'), null);
	} finally {
		delete global.pysimFetch;
		_pysimCardSession = null;
		_pysimArrCache = null;
		_pysimArrResolved = { session: null, byDf: {} };
	}
});

// ---- the profile-creation report (v4.5.0 round 2) ------------------------

test('the card scan counts its stats', async () => {
	global.pysimCustomFiles = [];
	global.pysimFetch = async (path, body) => {
		if (path === '/api/tree') return { exists: true, name: 'MF', children: [
			{ name: 'EF.ICCID', fid: '2fe2', isDir: false },
			{ name: 'EF.IMSI', fid: '6f07', isDir: false },
			{ name: 'EF.ADN', fid: '6f3a', isDir: false },
		] };
		if (path === '/api/select') {
			const fid = body.path.split('/').pop().toUpperCase();
			if (fid === '6F07') return { exists: false };
			return { name: 'EF.' + fid, fid: fid, file_type: 'transparent', file_size: 2,
				record_len: null, num_of_rec: null, exists: true, fci_hex: '6203820101' };
		}
		if (path === '/api/read') {
			if (body.path.endsWith('6F3A'))
				return { success: false, sw: '6982', error: 'security status not satisfied' };
			return { success: true, data: 'AABB' };
		}
		if (path === '/api/arr') return { ok: false, arrs: [] };
		throw new Error('unexpected fetch: ' + path);
	};
	try {
		const scan = await profilerScanCard(new Set(), new Set(), 'type_size');
		assert.strictEqual(scan.stats.visited, 3);
		assert.strictEqual(scan.stats.created, 2);
		assert.strictEqual(scan.stats.absent, 1);
		assert.strictEqual(scan.stats.withContents, 1);
		assert.strictEqual(scan.stats.withAccess, 0);
		assert.strictEqual(scan.stats.noArrRef, 2);
		assert.deepStrictEqual(scan.stats.arrUnresolved, []);
		assert.deepStrictEqual(scan.stats.unreadable, [{ path: 'MF/6F3A',
			sw: '6982', error: 'security status not satisfied' }]);
		// the present-path set carries the visited nodes and their ancestors
		assert.ok(scan.stats.presentPaths.includes('MF'));
		assert.ok(scan.stats.presentPaths.includes('MF/2FE2'));
		assert.ok(scan.stats.presentPaths.includes('MF/6F3A'));
		assert.strictEqual(scan.stats.sourceKind, 'card');
		assert.strictEqual(scan.stats.fciMode, 'type_size');
		assert.strictEqual(scan.stats.arrMode, 'full');
	} finally {
		delete global.pysimFetch;
		delete global.pysimCustomFiles;
	}
});

const CREATE_ARR_FCI = '621A82054221000F0583026F4F8A01058B036F06018802004B8801B0';

test('the snapshot scan counts access rules and unresolved references', async () => {
	const snap = { files: [
		{ path: 'MF/7F20/6F06', name: 'EF.ARR', fileType: 'linear_fixed', recordLen: 5,
		  numRecords: 1, content: { kind: 'record', records: [{ num: 1, data: '8001019000' }] } },
		{ path: 'MF/7F20/6F07', name: 'EF.A', fileType: 'transparent', fciHex: CREATE_ARR_FCI,
		  content: { kind: 'transparent', data: 'AA' } },
		{ path: 'MF/7F20/6F08', name: 'EF.B', fileType: 'transparent', fciHex: CREATE_ARR_FCI,
		  content: { kind: 'transparent', data: 'BB' } },
		{ path: 'MF/7F20/6F09', name: 'EF.C', fileType: 'transparent',
		  fciHex: '621A82054221000F0583026F4F8A01058B036F06098802004B8801B0',
		  content: { kind: 'transparent', data: 'CC' } },
		{ path: 'MF/7F20/6F0A', name: 'EF.D', fileType: 'transparent', fciHex: '6203820101',
		  content: { kind: 'transparent', data: 'DD' } },
	] };
	let scan = await profilerScanSnapshot(snap, new Set(), new Set(), 'type_size', new Set(), null, 'full');
	assert.strictEqual(scan.stats.created, 5);
	assert.strictEqual(scan.stats.withContents, 5);
	assert.strictEqual(scan.stats.withAccess, 2);
	assert.deepStrictEqual(scan.stats.arrUnresolved.map(x => x.path), ['MF/7F20/6F09']);
	assert.strictEqual(scan.stats.arrUnresolved[0].reason, 'record out of range');
	assert.strictEqual(scan.stats.noArrRef, 2);   // EF.ARR and EF.D
	scan = await profilerScanSnapshot(snap, new Set(), new Set(), 'type_size', new Set(), null, 'rw');
	assert.strictEqual(scan.stats.withAccess, 2);
	assert.strictEqual(scan.rules.filter(r => r.accessRules && r.accessRules.mode === 'contains').length, 2);
	// an uncaptured content is unreadable; an ignored one is not
	const noContent = { files: [
		{ path: 'MF/7F20/6F07', name: 'EF.A', fileType: 'transparent', content: null },
		{ path: 'MF/7F20/6F08', name: 'EF.B', fileType: 'transparent', content: null },
	] };
	scan = await profilerScanSnapshot(noContent, new Set(['6F07']), new Set(), 'type_size', new Set(), null, 'full');
	assert.deepStrictEqual(scan.stats.unreadable,
		[{ path: 'MF/7F20/6F08', sw: '', error: '', reason: 'not-captured' }]);
});

test('the creation report summary counts the scan and its services', () => {
	global.t = s => s;
	try {
		const stats = { created: 3, visited: 4, absent: 1, withContents: 2,
			withAccess: 2, noArrRef: 1,
			unreadable: [{}, {}], arrUnresolved: [{}],
			services: { tables: 2, missing: [{}, {}, {}], unchecked: [{}] } };
		const html = profilerCreateSummaryHtml(stats);
		assert.ok(html.includes('Rules created') && html.includes('>3<'), html);
		assert.ok(html.includes('Files visited') && html.includes('>4<'), html);
		assert.ok(html.includes('Absent (SELECT failed)') && html.includes('>1<'), html);
		assert.ok(html.includes('Contents captured') && html.includes('>2<'), html);
		assert.ok(html.includes('Access rules captured') && html.includes('>2<'), html);
		assert.ok(html.includes('No EF.ARR reference'), html);
		assert.ok(html.includes('Unreadable files') && html.includes('>2<'), html);
		assert.ok(html.includes('Unresolved EF.ARR references'), html);
		assert.ok(html.includes('Service tables read'), html);
		assert.ok(html.includes('Missing files for enabled services'), html);
		assert.ok(html.includes('Unchecked services'), html);
	} finally {
		delete global.t;
	}
});

test('the creation report lists the problems and the clean state', () => {
	global.t = s => s;
	try {
		const stats = {
			unreadable: [{ path: 'MF/7F20/6F3A', sw: '6982', error: '' },
				{ path: 'MF/2FE2', sw: '', error: '', reason: 'not-captured' }],
			arrUnresolved: [{ path: 'MF/7F20/6F07', ref: '6F0601', reason: 'no copy' }],
			services: { tables: 1,
				missing: [{ service: 'FDN', table: 'UST', role: 'EF.FDN', path: 'ADF.USIM/6F3B' }],
				unchecked: [] },
		};
		let html = profilerCreateListsHtml(stats);
		assert.ok(html.includes('Unreadable files (2)'), html);
		assert.ok(html.includes('SW 6982'), html);
		assert.ok(html.includes('not captured in the snapshot'), html);
		assert.ok(html.includes('Broken access references (1)'), html);
		assert.ok(html.includes('6F0601') && html.includes('no EF.ARR copy'), html);
		assert.ok(html.includes('Missing files for enabled services (1)'), html);
		assert.ok(html.includes('FDN') && html.includes('UST')
			&& html.includes('ADF.USIM/6F3B'), html);
		// each list is hidden when empty; the clean state names a good result
		html = profilerCreateListsHtml({ services: { tables: 1, missing: [], unchecked: [] } });
		assert.ok(!html.includes('Unreadable files'), html);
		assert.ok(!html.includes('Broken access references'), html);
		assert.ok(!html.includes('Missing files for enabled services'), html);
		assert.ok(html.includes('No problems found'), html);
		// no service table: the services check is skipped, and the clean line
		// must not contradict the skipped note (v4.5.0)
		html = profilerCreateListsHtml({ services: { tables: 0, missing: [], unchecked: [] } });
		assert.ok(html.includes('No service table was captured - the services check was skipped'), html);
		assert.ok(!html.includes('No problems found'), html);
		// the standard list error keeps its own line
		html = profilerCreateListsHtml({ services: { tables: 1, missing: [], unchecked: [], error: 'list' } });
		assert.ok(html.includes('The standard file list could not be loaded'), html);
	} finally {
		delete global.t;
	}
});

test('the creation report modal shows the profile, the source and its sections', () => {
	global.t = s => s;
	const els = {};
	global.document = { getElementById: id => (els[id] || (els[id] = { textContent: '', innerHTML: '' })) };
	_profilerCreate = {
		profile: { name: 'Bench' },
		stats: { fciMode: 'type_size_sfi', arrMode: 'rw', created: 1, visited: 1,
			services: { tables: 1, missing: [], unchecked: [] } },
		sourceKind: 'card', sourceLabel: '8970119000004600098',
	};
	try {
		profilerCreateRender();
		assert.strictEqual(els['profiler-create-title'].textContent,
			'Profile creation report: Bench');
		const source = els['profiler-create-source'].textContent;
		assert.ok(source.includes('Source: card 8970119000004600098'), source);
		assert.ok(source.includes('Filetype + size + SFI (FCP)'), source);
		assert.ok(source.includes('Read/write only (contains)'), source);
		assert.ok(els['profiler-create-summary'].innerHTML.includes('Rules created'));
		assert.ok(els['profiler-create-lists'].innerHTML.includes('No problems found'));
	} finally {
		delete global.document;
		delete global.t;
		_profilerCreate = null;
	}
});

test('Open the editor stores the draft, Discard drops it after a confirmation', async () => {
	const calls = [];
	const modal = { classList: {
		add: c => calls.push('hide:' + c),
		remove: c => calls.push('show:' + c) } };
	global.document = { getElementById: id => (id === 'profiler-create-modal' ? modal : null) };
	global.profiles = [];
	global.profilerSave = () => calls.push('save');
	global.profilerEdit = idx => calls.push('edit:' + idx);
	global.t = s => s;
	const stats = { services: { tables: 0, missing: [], unchecked: [] } };
	try {
		// Discard: confirmed, no store write
		global.pysimConfirm = async () => { calls.push('confirm'); return true; };
		_profilerCreate = { profile: { name: 'A' }, stats: stats, sourceKind: 'card', sourceLabel: '' };
		await profilerCreateDiscard();
		assert.deepStrictEqual(calls, ['confirm', 'hide:hidden']);
		assert.strictEqual(global.profiles.length, 0);
		assert.strictEqual(_profilerCreate, null);
		// a cancelled confirmation keeps the draft
		calls.length = 0;
		global.pysimConfirm = async () => { calls.push('confirm'); return false; };
		_profilerCreate = { profile: { name: 'B' }, stats: stats, sourceKind: 'card', sourceLabel: '' };
		await profilerCreateDiscard();
		assert.ok(_profilerCreate && _profilerCreate.profile.name === 'B');
		assert.deepStrictEqual(calls, ['confirm']);
		// Open the editor: the draft joins the store, then the editor opens
		calls.length = 0;
		_profilerCreate = { profile: { name: 'C' }, stats: stats, sourceKind: 'card', sourceLabel: '' };
		profilerCreateOpenEditor();
		assert.strictEqual(global.profiles.length, 1);
		assert.strictEqual(global.profiles[0].name, 'C');
		assert.deepStrictEqual(calls, ['hide:hidden', 'save', 'edit:0']);
		assert.strictEqual(_profilerCreate, null);
	} finally {
		delete global.document;
		delete global.profiles;
		delete global.profilerSave;
		delete global.profilerEdit;
		delete global.pysimConfirm;
		delete global.t;
		_profilerCreate = null;
	}
});

test('a profile scan shows the report before the editor', () => {
	const fn = extractFunc(html, 'profilerScanStart', true);
	assert.match(fn, /const scan = await profilerScanCard\(/);
	assert.match(fn, /const scan = await profilerScanSnapshot\(/);
	assert.match(fn, /profilerCreateOpen\(profile, scan\.stats, 'card'/);
	assert.match(fn, /profilerCreateOpen\(profile, scan\.stats, 'snapshot'/);
	assert.ok(!/profiles\.push\(/.test(fn), 'the draft is stored by the report only');
	assert.ok(!/profilerEdit\(/.test(fn), 'the editor opens from the report');
});

test('Open the editor and Discard are no-ops for a snapshot report', async () => {
	// The buttons are hidden in snapshot mode; the functions themselves must
	// refuse too (a keyboard/console path must not store a draft).
	const calls = [];
	global.document = { getElementById: id => (id === 'profiler-create-modal'
		? { classList: { add: c => calls.push('hide:' + c), remove() {} } } : null) };
	global.profiles = [];
	global.profilerSave = () => calls.push('save');
	global.profilerEdit = () => calls.push('edit');
	global.pysimConfirm = async () => { calls.push('confirm'); return true; };
	global.t = s => s;
	const pending = { profile: { name: 'S' }, stats: {}, mode: 'snapshot',
		sourceKind: 'card', sourceLabel: '' };
	_profilerCreate = pending;
	try {
		profilerCreateOpenEditor();
		await profilerCreateDiscard();
		assert.deepStrictEqual(calls, []);
		assert.strictEqual(_profilerCreate, pending, 'the report state is untouched');
		assert.strictEqual(global.profiles.length, 0);
	} finally {
		delete global.document;
		delete global.profiles;
		delete global.profilerSave;
		delete global.profilerEdit;
		delete global.pysimConfirm;
		delete global.t;
		_profilerCreate = null;
	}
});

test('the creation report modal and its buttons are wired', () => {
	assert.ok(html.includes('id="profiler-create-modal"'));
	assert.ok(html.includes('id="profiler-create-summary"'));
	assert.ok(html.includes('id="profiler-create-lists"'));
	assert.match(html, /onclick="profilerCreateOpenEditor\(\)"/);
	assert.match(html, /onclick="profilerCreateDiscard\(\)"/);
	assert.ok(html.includes('data-l10n="Open the editor"'));
	assert.ok(html.includes('data-l10n="Discard"'));
});

test('a language switch re-renders the open creation report', () => {
	// translatePage resets static labels; the report's title carries the
	// profile name and its summary/lists are dynamic, so the switch must
	// re-render them (v4.5.0).  This drives the router's switch path, not
	// profilerCreateRender directly.
	const els = {};
	global.document = { getElementById: id => (els[id] || (els[id] = { textContent: '', innerHTML: '' })) };
	const noop = () => {};
	const stubs = ['pysimFsFilterRender', 'pysimUpdateAdmIndicator',
		'pysimUpdatePinIndicator', 'pysimPinLegendRender',
		'pysimUpdateCardActionLabels', 'pysimUpdateStateIndicator',
		'spCntrPlaceholder', 'capRenderAnalysis', 'pysimCustomRender',
		'profilerScanRefreshOptions', 'pysimServicesRender', 'cardsRender',
		'cardsSetFormMode', 'scriptsRender', 'scriptsRebuildSelect'];
	for (const name of stubs) global[name] = noop;
	const origVisible = global.isViewVisible;
	global.isViewVisible = () => false;
	global._ramExplorerData = null;
	global._pysimLastStatus = null;
	global.t = s => 'EN:' + s;
	_profilerCreate = {
		profile: { name: 'Bench' },
		stats: { fciMode: 'type_size', arrMode: 'full', created: 2,
			services: { tables: 1, missing: [], unchecked: [] } },
		sourceKind: 'card', sourceLabel: '8970119000004600098',
	};
	eval(extractFunc(html, 'refreshDynamicI18n'));
	try {
		refreshDynamicI18n();
		assert.strictEqual(els['profiler-create-title'].textContent,
			'EN:Profile creation report: Bench');
		assert.ok(els['profiler-create-summary'].innerHTML.includes('EN:Rules created'),
			els['profiler-create-summary'].innerHTML);
		global.t = s => 'RU:' + s;
		refreshDynamicI18n();
		assert.strictEqual(els['profiler-create-title'].textContent,
			'RU:Profile creation report: Bench');
		assert.ok(els['profiler-create-summary'].innerHTML.includes('RU:Rules created'),
			els['profiler-create-summary'].innerHTML);
		// snapshot mode: the same title re-render carries the snapshot name
		_profilerCreate = {
			profile: { name: 'Bench snap' }, mode: 'snapshot', sourceKind: 'card',
			sourceLabel: '',
			stats: { created: 1, unreadable: [], arrUnresolved: [],
				services: { tables: 0, missing: [], unchecked: [] } },
		};
		global.t = s => 'EN:' + s;
		refreshDynamicI18n();
		assert.strictEqual(els['profiler-create-title'].textContent,
			'EN:Snapshot creation report: Bench snap');
		global.t = s => 'RU:' + s;
		refreshDynamicI18n();
		assert.strictEqual(els['profiler-create-title'].textContent,
			'RU:Snapshot creation report: Bench snap');
	} finally {
		for (const name of stubs) delete global[name];
		if (origVisible === undefined) delete global.isViewVisible;
		else global.isViewVisible = origVisible;
		delete global._ramExplorerData;
		delete global._pysimLastStatus;
		delete global._pysimAdmStateKey;
		delete global._pysimPinStateKey;
		delete global.document;
		delete global.t;
		_profilerCreate = null;
	}
});

// ---- the shared issue renderer and the snapshot creation report (v4.6.0) -

test('the issue blocks are shared verbatim with the creation report', () => {
	global.t = s => s;
	try {
		const stats = {
			unreadable: [{ path: 'MF/7F20/6F3A', sw: '6982', error: '' }],
			arrUnresolved: [{ path: 'MF/7F20/6F07', ref: '6F0601', reason: 'no copy' }],
			services: { tables: 1, missing: [
				{ service: 'FDN', table: 'UST', role: 'EF.FDN', path: 'ADF.USIM/6F3B' }], unchecked: [] },
			sfiUnknown: [],
		};
		assert.strictEqual(profilerCreateListsHtml(stats), profilerIssueBlocksHtml(stats));
		const html = profilerIssueBlocksHtml(stats);
		const iUn = html.indexOf('Unreadable files');
		const iBr = html.indexOf('Broken access references');
		const iMi = html.indexOf('Missing files for enabled services');
		assert.ok(iUn >= 0 && iUn < iBr && iBr < iMi, html);
		assert.ok(html.includes('Unreadable files (1)'), html);
		assert.ok(html.includes('Broken access references (1)'), html);
		assert.ok(html.includes('Missing files for enabled services (1)'), html);
		assert.strictEqual(profilerIssueBlocksHtml({ services: {} }), '');
		const withSfi = profilerIssueBlocksHtml({ services: {},
			sfiUnknown: [{ path: 'MF/2F00', value: '39', reason: 'malformed' }] });
		assert.ok(withSfi.includes('SFI could not be determined (1)'), withSfi);
	} finally {
		delete global.t;
	}
});

function fakeProfilerEl() {
	const classes = new Set();
	return { textContent: '', innerHTML: '', classList: {
		add: c => classes.add(c), remove: c => classes.delete(c),
		has: c => classes.has(c) } };
}

test('the snapshot creation report shows its title, summary and Close only', () => {
	global.t = s => s;
	const els = {};
	global.document = { getElementById: id => (els[id] || (els[id] = fakeProfilerEl())) };
	_profilerCreate = {
		profile: { name: 'Bench snap' }, mode: 'snapshot', sourceKind: 'card',
		sourceLabel: '8970119000004600098',
		stats: { created: 12,
			unreadable: [{ path: 'MF/2FE2', sw: '6982', error: '' }],
			arrUnresolved: [{ path: 'MF/6F07', ref: '6F0601', reason: 'no copy' }],
			services: { tables: 2, missing: [], unchecked: [] } },
	};
	try {
		profilerCreateRender();
		assert.strictEqual(els['profiler-create-title'].textContent,
			'Snapshot creation report: Bench snap');
		const src = els['profiler-create-source'].textContent;
		assert.ok(src.includes('Source: card 8970119000004600098'), src);
		assert.strictEqual(src.includes('FCP/FCI check'), false, src);
		assert.strictEqual(src.includes('Access rules (ARR) check'), false, src);
		assert.ok(els['profiler-create-intro'].textContent.includes('already saved'),
			els['profiler-create-intro'].textContent);
		const summary = els['profiler-create-summary'].innerHTML;
		assert.ok(summary.includes('Files captured') && summary.includes('>12<'), summary);
		assert.ok(summary.includes('Unreadable files'), summary);
		assert.ok(summary.includes('Unresolved EF.ARR references'), summary);
		assert.ok(summary.includes('Service tables read'), summary);
		assert.ok(summary.includes('Missing files for enabled services'), summary);
		assert.ok(els['profiler-create-lists'].innerHTML.includes('Unreadable files (1)'),
			els['profiler-create-lists'].innerHTML);
		// only Close is reachable
		assert.strictEqual(els['profiler-create-close-btn'].classList.has('hidden'), false);
		assert.strictEqual(els['profiler-create-discard-btn'].classList.has('hidden'), true);
		assert.strictEqual(els['profiler-create-open-btn'].classList.has('hidden'), true);
		// closing drops the report and hides the modal (the snapshot is saved)
		profilerCreateClose();
		assert.strictEqual(_profilerCreate, null);
		assert.strictEqual(els['profiler-create-modal'].classList.has('hidden'), true);
	} finally {
		delete global.document;
		delete global.t;
		_profilerCreate = null;
	}
});

test('a profile report keeps the editor and Discard buttons', () => {
	global.t = s => s;
	const els = {};
	global.document = { getElementById: id => (els[id] || (els[id] = fakeProfilerEl())) };
	_profilerCreate = {
		profile: { name: 'Bench' }, mode: 'profile', sourceKind: 'card',
		sourceLabel: '8970',
		stats: { fciMode: 'type_size', arrMode: 'full', created: 1,
			services: { tables: 1, missing: [], unchecked: [] } },
	};
	try {
		profilerCreateRender();
		assert.strictEqual(els['profiler-create-title'].textContent,
			'Profile creation report: Bench');
		const src = els['profiler-create-source'].textContent;
		assert.ok(src.includes('FCP/FCI check') && src.includes('Access rules (ARR) check'), src);
		assert.ok(els['profiler-create-intro'].textContent.includes('not part of the profile'),
			els['profiler-create-intro'].textContent);
		assert.strictEqual(els['profiler-create-close-btn'].classList.has('hidden'), true);
		assert.strictEqual(els['profiler-create-discard-btn'].classList.has('hidden'), false);
		assert.strictEqual(els['profiler-create-open-btn'].classList.has('hidden'), false);
	} finally {
		delete global.document;
		delete global.t;
		_profilerCreate = null;
	}
});

test('a snapshot scan saves the snapshot before it shows the report', async () => {
	global.t = s => s;
	const calls = [];
	const els = {};
	const el = id => ({ value: id === 'profiler-scan-name' ? 'Bench' : 'exact',
		classList: { add() {}, remove() {}, toggle() {} }, disabled: false,
		textContent: 'Value', readOnly: false, focus() {}, setAttribute() {} });
	global.document = {
		getElementById: id => (els[id] || (els[id] = el(id))),
		querySelectorAll: () => [],
	};
	// module-scope harness functions are writable bindings; the page-only
	// helpers of the branch are globals
	const saved = {
		profilerScanCard: profilerScanCard,
		profilerTimingAccumulator: profilerTimingAccumulator,
		profilerSnapshotIccid: profilerSnapshotIccid,
		profilerNewId: profilerNewId,
		profilerSetView: profilerSetView,
		filesSwitchSubtab: filesSwitchSubtab,
		profilerScanSetTarget: profilerScanSetTarget,
		profilerCreateSnapshotOpen: profilerCreateSnapshotOpen,
		snapshotsSave: global.snapshotsSave,
		profilerScanCancel: global.profilerScanCancel,
	};
	profilerScanCard = async () => ({ rules: [{ path: 'MF/2FE2' }],
		stats: { created: 1, unreadable: [], arrUnresolved: [], presentPaths: [] } });
	profilerTimingAccumulator = () => ({ stats: () => ({}) });
	profilerSnapshotIccid = () => '8970';
	profilerNewId = () => 'id1';
	profilerSetView = () => calls.push('view');
	filesSwitchSubtab = () => calls.push('list');
	profilerScanSetTarget = () => {};
	profilerCreateSnapshotOpen = async (snap, stats) =>
		calls.push('report:' + snap.name + ':' + stats.created);
	global.snapshotsSave = () => calls.push('save:' + global.snapshots.length);
	global.profilerScanCancel = () => calls.push('cancel');
	global.profiles = [];
	global.snapshots = [];
	_profilerCreate = null;
	const origTarget = _scanTarget;
	const origView = profilerView;
	_scanTarget = 'snapshot';
	profilerView = 'list';
	try {
		eval(extractFunc(html, 'profilerScanStart', true));
		await profilerScanStart();
		assert.deepStrictEqual(calls, ['save:1', 'cancel', 'list', 'report:Bench:1']);
		assert.strictEqual(global.snapshots.length, 1);
		assert.strictEqual(global.snapshots[0].name, 'Bench');
		assert.strictEqual(global.profiles.length, 0, 'no profile draft is created');
		assert.strictEqual(_profilerCreate, null);
	} finally {
		profilerScanCard = saved.profilerScanCard;
		profilerTimingAccumulator = saved.profilerTimingAccumulator;
		profilerSnapshotIccid = saved.profilerSnapshotIccid;
		profilerNewId = saved.profilerNewId;
		profilerSetView = saved.profilerSetView;
		filesSwitchSubtab = saved.filesSwitchSubtab;
		profilerScanSetTarget = saved.profilerScanSetTarget;
		profilerCreateSnapshotOpen = saved.profilerCreateSnapshotOpen;
		if (saved.snapshotsSave === undefined) delete global.snapshotsSave;
		else global.snapshotsSave = saved.snapshotsSave;
		if (saved.profilerScanCancel === undefined) delete global.profilerScanCancel;
		else global.profilerScanCancel = saved.profilerScanCancel;
		delete global.document;
		delete global.profiles;
		delete global.snapshots;
		delete global.t;
		_scanTarget = origTarget;
		profilerView = origView;
	}
});

test('a snapshot report survives a failing services check', async () => {
	global.t = s => s;
	const els = {};
	global.document = { getElementById: id => (els[id] || (els[id] = fakeProfilerEl())) };
	const origServices = global.profilerCreationServices;
	global.profilerCreationServices = async () => { throw new Error('list unavailable'); };
	_profilerCreate = null;
	try {
		await profilerCreateSnapshotOpen({ name: 'S', iccid: '8970' },
			{ created: 3, unreadable: [], arrUnresolved: [], presentPaths: [] });
		assert.strictEqual(_profilerCreate.mode, 'snapshot');
		assert.ok(_profilerCreate.stats.services.error.includes('list unavailable'));
		assert.ok(els['profiler-create-lists'].innerHTML.includes(
			'The services check failed: list unavailable'),
			els['profiler-create-lists'].innerHTML);
		assert.strictEqual(els['profiler-create-modal'].classList.has('hidden'), false);
	} finally {
		if (origServices === undefined) delete global.profilerCreationServices;
		else global.profilerCreationServices = origServices;
		delete global.document;
		delete global.t;
		_profilerCreate = null;
	}
});

test('the snapshot report resolves the captured 8B references', async () => {
	global.t = s => s;
	const els = {};
	global.document = { getElementById: id => (els[id] || (els[id] = fakeProfilerEl())) };
	const origServices = global.profilerCreationServices;
	global.profilerCreationServices = async () => ({ tables: 0, missing: [], unchecked: [] });
	const snapshot = { name: 'S', iccid: '8970', files: [
		{ path: 'MF/7F20/6F07', name: 'EF.X', fileType: 'transparent', fciHex: CREATE_ARR_FCI },
	] };
	_profilerCreate = null;
	try {
		await profilerCreateSnapshotOpen(snapshot,
			{ created: 1, unreadable: [], presentPaths: ['MF/7F20/6F07'] });
		assert.strictEqual(_profilerCreate.stats.arrUnresolved.length, 1);
		assert.strictEqual(_profilerCreate.stats.arrUnresolved[0].path, 'MF/7F20/6F07');
		assert.strictEqual(_profilerCreate.stats.arrUnresolved[0].reason, 'no copy');
		assert.ok(els['profiler-create-lists'].innerHTML.includes(
			'Broken access references (1)'), els['profiler-create-lists'].innerHTML);
		assert.ok(els['profiler-create-summary'].innerHTML.includes(
			'Unresolved EF.ARR references'), els['profiler-create-summary'].innerHTML);
	} finally {
		if (origServices === undefined) delete global.profilerCreationServices;
		else global.profilerCreationServices = origServices;
		delete global.document;
		delete global.t;
		_profilerCreate = null;
	}
});

// ---- the check's card-health block (v4.6.0) ------------------------------
test('the check health lists read errors, broken references and missing service files', async () => {
	global.t = s => s;
	const runInfo = { files: [
		{ path: 'MF/6F07', fci_hex: CREATE_ARR_FCI },           // already a rule result
		{ path: 'MF/6F08', fci_hex: CREATE_ARR_FCI },
		{ path: 'MF/6F09', fci_hex: '6208820238218B026F06' },   // malformed 8B
		{ path: 'MF/6F0A', fci_hex: '620482023821' },           // no 8B
	] };
	const source = { kind: 'card', arrs: async () => [], resolveArr: async () => null };
	const results = [
		{ path: 'MF/2FE2', checks: [], readError: { sw: '6982', error: '' } },
		{ path: 'MF/6F07', checks: [{ label: 'accessRules', unresolved: true,
			unresolvedRef: '6F0601', unresolvedReason: 'record out of range' }] },
	];
	const origServices = global.profilerCreationServices;
	global.profilerCreationServices = async () => ({ tables: 1, missing: [
		{ service: 'FDN', table: 'UST', role: 'EF.FDN', path: 'ADF.USIM/6F3B' }], unchecked: [] });
	try {
		const health = await profilerHealthCompute({ rules: [{ path: 'MF/2FE2' }, { path: 'MF/6F07' }] },
			source, results, runInfo);
		assert.deepStrictEqual(health.unreadable.map(x => x.path), ['MF/2FE2']);
		assert.strictEqual(health.unreadable[0].sw, '6982');
		// the rule result's reason wins; the walk adds the other two files
		assert.deepStrictEqual(health.arrUnresolved.map(x => x.path),
			['MF/6F07', 'MF/6F08', 'MF/6F09']);
		assert.strictEqual(health.arrUnresolved[0].reason, 'record out of range');
		assert.strictEqual(health.arrUnresolved[1].reason, 'no copy');
		assert.strictEqual(health.arrUnresolved[2].reason, 'malformed');
		assert.strictEqual(health.services.missing.length, 1);
		assert.strictEqual(profilerHealthIssueCount(health), 5);
		const html = profilerHealthHtml(health);
		assert.ok(html.includes('Card issues (informational) (5)'), html);
		assert.ok(html.includes('Unreadable files (1)'), html);
		assert.ok(html.includes('Broken access references (3)'), html);
		assert.ok(html.includes('Missing files for enabled services (1)'), html);
		assert.ok(!html.includes('MF/6F0A'), 'a file without 8B contributes nothing');
	} finally {
		if (origServices === undefined) delete global.profilerCreationServices;
		else global.profilerCreationServices = origServices;
		profilerRunInfo = null;
		delete global.t;
	}
});

test('a clean check hides the health block and shows no count', async () => {
	global.t = s => s;
	const runInfo = { files: [] };
	const origServices = global.profilerCreationServices;
	global.profilerCreationServices = async () => ({ tables: 1, missing: [], unchecked: [] });
	try {
		const health = await profilerHealthCompute({ rules: [] },
			{ kind: 'card', arrs: async () => [] }, [], runInfo);
		assert.strictEqual(profilerHealthIssueCount(health), 0);
		assert.strictEqual(profilerHealthHtml(health), '');
	} finally {
		if (origServices === undefined) delete global.profilerCreationServices;
		else global.profilerCreationServices = origServices;
		profilerRunInfo = null;
		delete global.t;
	}
});

test('a failed extra walk skips the services check in the health block', async () => {
	global.t = s => s;
	const runInfo = { files: [], error: 'card gone mid-walk' };
	let called = 0;
	const origServices = global.profilerCreationServices;
	global.profilerCreationServices = async () => {
		called += 1;
		return { tables: 1, missing: [{ service: 'X', table: 'UST', path: 'P' }], unchecked: [] };
	};
	try {
		const health = await profilerHealthCompute({ rules: [] }, { kind: 'card' }, [], runInfo);
		assert.strictEqual(called, 0, 'the services check is skipped on an incomplete set');
		assert.strictEqual(health.services, null);
		assert.strictEqual(profilerHealthIssueCount(health), 0);
		assert.strictEqual(profilerHealthHtml(health), '');
	} finally {
		if (origServices === undefined) delete global.profilerCreationServices;
		else global.profilerCreationServices = origServices;
		profilerRunInfo = null;
		delete global.t;
	}
});

test('a services-check error is shown in the health block', async () => {
	global.t = s => s;
	const runInfo = { files: [] };
	const origServices = global.profilerCreationServices;
	global.profilerCreationServices = async () => { throw new Error('list unavailable'); };
	try {
		const health = await profilerHealthCompute({ rules: [] }, { kind: 'card' }, [], runInfo);
		assert.strictEqual(health.services.error, 'list unavailable');
		assert.strictEqual(profilerHealthIssueCount(health), 1);
		const html = profilerHealthHtml(health);
		assert.ok(html.includes('The services check failed: list unavailable'), html);
	} finally {
		if (origServices === undefined) delete global.profilerCreationServices;
		else global.profilerCreationServices = origServices;
		profilerRunInfo = null;
		delete global.t;
	}
});

test('the health reference finder resolves copies and skips files without 8B', async () => {
	const arr = [{ fid: '6F06', path: 'ADF.USIM/6F06', records: ['8001019000'] }];
	// an AID-rooted path folds onto the symbolic copy
	assert.deepStrictEqual(await profilerHealthArrRefs(
		[{ path: 'A0000000871002/6F07', fciHex: CREATE_ARR_FCI }], arr, undefined), []);
	// no copy, malformed and no-8B files
	const refs = await profilerHealthArrRefs([
		{ path: 'MF/7F20/6F07', fciHex: CREATE_ARR_FCI },
		{ path: 'MF/6F09', fciHex: '6208820238218B026F06' },
		{ path: 'MF/6F0A', fciHex: '620482023821' },
	], [], undefined);
	assert.deepStrictEqual(refs.map(r => r.path), ['MF/7F20/6F07', 'MF/6F09']);
	assert.strictEqual(refs[0].reason, 'no copy');
	assert.strictEqual(refs[1].reason, 'malformed');
});

test('profilerRunRule records a refused read in readError', async () => {
	// the card-health block reads the rule results' readError (v4.6.0); pin the
	// fields the rule itself produces, not a hand-seeded fake
	const source = {
		kind: 'card',
		select: async () => ({ exists: true, name: 'EF.SUME', file_type: 'transparent',
			file_size: 2, record_len: null, num_of_rec: null, fci_hex: null }),
		read: async () => ({ success: false, sw: '6982',
			error: 'security status not satisfied' }),
		arrs: async () => [],
	};
	const res = await profilerRunRule({ path: 'MF/7F20/6F54', fileType: 'transparent',
		fileSize: 2, fciMode: 'type_size',
		content: { mode: 'exact', kind: 'transparent', expected: 'AABB' } }, source);
	assert.strictEqual(res.status, 'fail');
	assert.deepStrictEqual(res.readError,
		{ sw: '6982', error: 'security status not satisfied' });
	assert.ok(res.checks.some(c => c.label === 'content' && !c.ok), 'the content check fails');
});

test('profilerRunRule records a thrown read in readError', async () => {
	const source = {
		kind: 'card',
		select: async () => ({ exists: true, name: 'EF.SUME', file_type: 'transparent',
			file_size: 2, record_len: null, num_of_rec: null, fci_hex: null }),
		read: async () => { throw new Error('card went away'); },
		arrs: async () => [],
	};
	const res = await profilerRunRule({ path: 'MF/7F20/6F54', fileType: 'transparent',
		fileSize: 2, fciMode: 'type_size',
		content: { mode: 'exact', kind: 'transparent', expected: 'AABB' } }, source);
	assert.strictEqual(res.status, 'error');
	assert.deepStrictEqual(res.readError, { error: 'card went away' });
});

test('the check-time unresolved access check carries its reference and reason', async () => {
	const source = {
		kind: 'card',
		select: async () => ({ exists: true, name: 'EF.SUME', file_type: 'transparent',
			file_size: 0, record_len: null, num_of_rec: null, fci_hex: CREATE_ARR_FCI }),
		arrs: async () => [],
	};
	const res = await profilerRunRule({ path: 'MF/7F20/6F54', fileType: 'transparent',
		fileSize: 0, fciMode: 'type_size',
		accessRules: { unresolved: true, ref: '6F0601', reason: 'record out of range',
			expected: [] } }, source);
	assert.strictEqual(res.status, 'error');
	const c = res.checks.find(x => x.label === 'accessRules');
	assert.strictEqual(c.unresolved, true);
	assert.strictEqual(c.unresolvedRef, '6F0601');
	assert.strictEqual(c.unresolvedReason, 'record out of range');
});

test('a live check reports a rule file 8B without an access block, like a snapshot', async () => {
	// v4.6.0 parity: the live walk excludes the profile's files, so before the
	// rule results carried their selected FCI a live check skipped the 8B of a
	// file whose rule had no access block while a snapshot check saw it.
	global.t = s => s;
	const FCI = CREATE_ARR_FCI;
	const rule = { type: 'file', path: 'MF/7F20/6F54', fileType: 'transparent',
		fileSize: 0, fciMode: 'type_size' };       // no accessRules block
	const liveSource = {
		kind: 'card',
		select: async () => ({ exists: true, name: 'EF.SUME', file_type: 'transparent',
			file_size: 0, record_len: null, num_of_rec: null, fci_hex: FCI, fci_form: null }),
		arrs: async () => [],
		resolveArr: async () => null,
	};
	const origServices = global.profilerCreationServices;
	global.profilerCreationServices = async () => ({ tables: 1, missing: [], unchecked: [] });
	try {
		const res = await profilerRunRule(rule, liveSource);
		assert.strictEqual(res.fciHex, FCI, 'the rule result carries the selected FCI');
		const live = await profilerHealthCompute({ rules: [rule] }, liveSource, [res],
			{ files: [] });
		assert.deepStrictEqual(live.arrUnresolved.map(x => x.path), ['MF/7F20/6F54']);
		assert.strictEqual(live.arrUnresolved[0].reason, 'no copy');
		// the snapshot check sees the same captured file and agrees
		const snapshot = { files: [{ path: 'MF/7F20/6F54', name: 'EF.SUME',
			fileType: 'transparent', fileSize: 0, fciHex: FCI }] };
		const snapSource = profilerSnapshotSource(snapshot);
		const snapRes = await profilerRunRule(rule, snapSource);
		const snap = await profilerHealthCompute({ rules: [rule] }, snapSource, [snapRes],
			{ files: [] });
		assert.deepStrictEqual(snap.arrUnresolved.map(x => x.path), ['MF/7F20/6F54']);
		assert.strictEqual(snap.arrUnresolved[0].reason, 'no copy');
	} finally {
		if (origServices === undefined) delete global.profilerCreationServices;
		else global.profilerCreationServices = origServices;
		delete global.t;
	}
});

test('the health dedupe folds AID-rooted and symbolic spellings of one path', async () => {
	// AID-rooted rule result and the symbolic walk entry are one file: the
	// rule result wins and no duplicate is listed.  A rule result without an
	// FCI contributes nothing (the rule's own failure is reported by its
	// checks).
	const origServices = global.profilerCreationServices;
	global.profilerCreationServices = async () => ({ tables: 1, missing: [], unchecked: [] });
	try {
		const health = await profilerHealthCompute({ rules: [] },
			{ kind: 'card', arrs: async () => [], resolveArr: async () => null },
			[{ path: 'A0000000871002/6F06', fciHex: null }],
			{ files: [] });
		assert.deepStrictEqual(health.arrUnresolved, []);
		assert.ok(health.services && !health.services.error, 'the services check runs');
		const dedupe = await profilerHealthCompute({ rules: [] },
			{ kind: 'card', arrs: async () => [], resolveArr: async () => null },
			[{ path: 'A0000000871002/6F07', fciHex: CREATE_ARR_FCI },
				{ path: 'ADF.USIM/6F07', fciHex: CREATE_ARR_FCI }],
			{ files: [{ path: 'ADF.USIM/6F07', fci_hex: CREATE_ARR_FCI }] });
		assert.deepStrictEqual(dedupe.arrUnresolved.map(x => x.path), ['A0000000871002/6F07']);
	} finally {
		if (origServices === undefined) delete global.profilerCreationServices;
		else global.profilerCreationServices = origServices;
	}
});

test('the health reference finder skips a GSM-form file and a rule result without an FCI', async () => {
	const origServices = global.profilerCreationServices;
	global.profilerCreationServices = async () => ({ tables: 0, missing: [], unchecked: [] });
	try {
		// unit: a TS 51 011 GSM file information has no FCP/'8B' concept and is
		// skipped even when its bytes would parse as a BER reference
		const gsm = await profilerHealthArrRefs([
			{ path: 'MF/7F20/6F07', fciHex: CREATE_ARR_FCI, fciForm: 'gsm' },
			{ path: 'MF/7F20/6F08', fciHex: CREATE_ARR_FCI, fciForm: null },
		], [], undefined);
		assert.deepStrictEqual(gsm.map(r => r.path), ['MF/7F20/6F08']);
		// compute: the same through a rule result, and a result without an FCI
		// must not occupy its path and hide the walk entry that has one
		const source = { kind: 'card', arrs: async () => [], resolveArr: async () => null };
		const gsmHealth = await profilerHealthCompute({ rules: [] }, source,
			[{ path: 'MF/7F20/6F07', fciHex: CREATE_ARR_FCI, fciForm: 'gsm' }], { files: [] });
		assert.deepStrictEqual(gsmHealth.arrUnresolved, []);
		const walk = await profilerHealthCompute({ rules: [] }, source,
			[{ path: 'MF/7F20/6F07', fciHex: null }],
			{ files: [{ path: 'MF/7F20/6F07', fci_hex: CREATE_ARR_FCI }] });
		assert.deepStrictEqual(walk.arrUnresolved.map(x => x.path), ['MF/7F20/6F07']);
		assert.strictEqual(walk.arrUnresolved[0].reason, 'no copy');
	} finally {
		if (origServices === undefined) delete global.profilerCreationServices;
		else global.profilerCreationServices = origServices;
	}
});

test('a snapshot check forwards the snapshot and resolves its captured copy', async () => {
	global.t = s => s;
	const snapshot = { files: [
		{ path: 'ADF.USIM/6F06', name: 'EF.ARR', fileType: 'linear fixed',
		  recordLen: 5, numRecords: 1,
		  content: { kind: 'record', records: [{ num: 1, data: '8001019000' }] } },
		{ path: 'ADF.USIM/6F07', name: 'EF.IMSI', fileType: 'transparent', fciHex: CREATE_ARR_FCI },
	] };
	const runInfo = { files: [{ path: 'ADF.USIM/6F07', name: 'EF.IMSI' }] };
	const source = profilerSnapshotSource(snapshot);
	let captured = null;
	const origServices = global.profilerCreationServices;
	global.profilerCreationServices = async (stats, kind, snap) => {
		captured = { stats: stats, kind: kind, snap: snap };
		return { tables: 1, missing: [], unchecked: [] };
	};
	try {
		const health = await profilerHealthCompute({ rules: [] }, source, [], runInfo);
		assert.strictEqual(captured.kind, 'snapshot');
		assert.strictEqual(captured.snap, snapshot);
		assert.ok(captured.stats.presentPaths.includes('ADF.USIM/6F07'),
			captured.stats.presentPaths.join(','));
		// the captured EF.ARR copy resolves the 8B reference: no broken ref
		assert.deepStrictEqual(health.arrUnresolved, []);
	} finally {
		if (origServices === undefined) delete global.profilerCreationServices;
		else global.profilerCreationServices = origServices;
		profilerRunInfo = null;
		delete global.t;
	}
});

test('the results summary and the health block show the issues', () => {
	global.t = s => s;
	const els = {};
	global.document = { getElementById: id => (els[id] || (els[id] = { textContent: '', innerHTML: '' })) };
	global.pysimCustomFiles = [];
	profilerResults = [{ path: 'MF/2FE2', status: 'pass', checks: [] }];
	profilerResultsHeader = { kind: 'profile', from: 'P', to: '8970' };
	profilerResultsLabels = null;
	profilerMismatchOnly = false;
	profilerRunInfo = { files: [] };
	profilerHealth = { unreadable: [{ path: 'MF/2FE2', sw: '6982' }],
		arrUnresolved: [], services: { tables: 1, missing: [], unchecked: [] } };
	try {
		profilerRenderResultsView();
		assert.ok(els['profiler-summary'].innerHTML.includes('Card issues: 1'),
			els['profiler-summary'].innerHTML);
		assert.ok(els['profiler-health'].innerHTML.includes('Card issues (informational) (1)'),
			els['profiler-health'].innerHTML);
		assert.ok(els['profiler-health'].innerHTML.includes('MF/2FE2'), els['profiler-health'].innerHTML);
		// clean: no count, no block
		profilerHealth = { unreadable: [], arrUnresolved: [],
			services: { tables: 1, missing: [], unchecked: [] } };
		profilerRenderResultsView();
		assert.strictEqual(els['profiler-summary'].innerHTML.includes('Card issues:'), false);
		assert.strictEqual(els['profiler-health'].innerHTML, '');
	} finally {
		delete global.document;
		delete global.pysimCustomFiles;
		delete global.t;
		profilerResults = null;
		profilerResultsHeader = null;
		profilerRunInfo = null;
		profilerHealth = null;
	}
});

test('the health computation never changes the rule verdicts', async () => {
	global.t = s => s;
	const els = {};
	global.document = { getElementById: id => (els[id] || (els[id] = { textContent: '', innerHTML: '' })) };
	global.pysimCustomFiles = [];
	const origSetView = profilerSetView;
	profilerSetView = () => {};
	const source = {
		kind: 'card',
		select: async () => ({ exists: true, name: 'EF.ICCID', file_type: 'transparent',
			file_size: 2, record_len: null, num_of_rec: null, fci_hex: null }),
		read: async () => ({ success: true, data: 'AABB' }),
		extraFiles: async () => [{ path: 'MF/6F07', name: 'EF.IMSI' }],
		arrs: async () => [],
	};
	const rule = { type: 'file', path: 'MF/2FE2', name: 'EF.ICCID', fileType: 'transparent',
		fileSize: 2, fciMode: 'type_size',
		content: { mode: 'exact', kind: 'transparent', expected: 'AABB' } };
	const origServices = global.profilerCreationServices;
	const run = async () => {
		await profilerRunProfile({ name: 'P', rules: [rule] }, source,
			{ kind: 'profile', from: 'P', to: '8970' }, null,
			{ expected: 'P', actual: '8970', prefix: true });
		return profilerResults.map(r => ({
			path: r.path, status: r.status,
			checks: r.checks.map(c => c.label + ':' + c.ok) }));
	};
	try {
		eval(extractFunc(html, 'profilerRunProfile', true));
		global.profilerCreationServices = async () => ({ tables: 1, missing: [
			{ service: 'FDN', table: 'UST', path: 'ADF.USIM/6F3B' }], unchecked: [] });
		const withIssues = await run();
		assert.ok(profilerHealthIssueCount(profilerHealth) > 0);
		global.profilerCreationServices = async () => { throw new Error('boom'); };
		const withError = await run();
		assert.deepStrictEqual(withIssues, withError);
	} finally {
		if (origServices === undefined) delete global.profilerCreationServices;
		else global.profilerCreationServices = origServices;
		profilerSetView = origSetView;
		delete global.document;
		delete global.pysimCustomFiles;
		delete global.t;
		profilerResults = null;
		profilerResultsHeader = null;
		profilerResultsLabels = null;
		profilerRunInfo = null;
		profilerHealth = null;
	}
});

// ---- extra files in a profile check (v4.5.0 round 3) ---------------------

test('a snapshot check lists its extra files informationally', async () => {
	global.t = s => s;
	const snapshot = { files: [
		{ path: 'MF/2FE2', name: 'EF.ICCID', fileType: 'transparent', fileSize: 2,
		  content: { kind: 'transparent', data: 'ABCD' } },
		{ path: 'MF/6F07', name: 'EF.IMSI', fileType: 'transparent', fileSize: 2,
		  content: { kind: 'transparent', data: 'AABB' } },
	] };
	const source = profilerSnapshotSource(snapshot);
	const rule = { type: 'file', path: 'MF/2FE2', name: 'EF.ICCID',
		fileType: 'transparent', fileSize: 2, fciMode: 'type_size' };
	const res = await profilerRunRule(rule, source);
	assert.strictEqual(res.status, 'pass');
	const extra = await source.extraFiles(new Set([profilerCanonPath(rule.path)]));
	assert.deepStrictEqual(extra.map(f => f.path), ['MF/6F07']);
	const html = profilerExtraFilesHtml({ files: extra });
	assert.ok(html.includes('not required to be absent'), html);
	assert.ok(html.includes('MF/6F07'), html);
	// an AID-rooted snapshot path matches its symbolic rule path
	const aid = { files: [{ path: 'A0000000871002FF49FF0589/6F07', name: 'EF.IMSI' }] };
	assert.deepStrictEqual(
		await profilerSnapshotSource(aid).extraFiles(new Set([profilerCanonPath('ADF.USIM/6F07')])), []);
	delete global.t;
});

test('the card file-set walker selects every node without reading contents', async () => {
	global.pysimCustomFiles = [];
	const selects = [];
	global.pysimFetch = async (path, body) => {
		if (path === '/api/tree') return { exists: true, name: 'MF', children: [
			{ name: 'EF.ICCID', fid: '2fe2', isDir: false },
			{ name: 'EF.IMSI', fid: '6f07', isDir: false },
		] };
		if (path === '/api/select') {
			selects.push(body.path);
			return { exists: body.path.endsWith('2FE2'), name: 'EF.ICCID' };
		}
		throw new Error('unexpected fetch: ' + path);
	};
	try {
		const progress = [];
		const present = await profilerWalkFileSet((d, tt) => progress.push([d, tt]));
		assert.deepStrictEqual(present.map(f => f.path), ['MF/2FE2']);
		assert.deepStrictEqual(selects, ['MF/2FE2', 'MF/6F07']);
		assert.deepStrictEqual(progress, [[0, 2], [1, 2], [2, 2]]);
		// the extra set is the present paths minus the rules
		const source = {
			extraFiles: async (paths, onProgress) =>
				(await profilerWalkFileSet(onProgress)).filter(f => !paths.has(profilerCanonPath(f.path))),
		};
		assert.deepStrictEqual(
			await source.extraFiles(new Set([profilerCanonPath('MF/2FE2')])), []);
	} finally {
		delete global.pysimFetch;
		delete global.pysimCustomFiles;
	}
});

test('the card walker reports a card-gone select as a failure', async () => {
	global.pysimCustomFiles = [];
	global.pysimFetch = async (path) => {
		if (path === '/api/tree') return { exists: true, name: 'MF',
			children: [{ name: 'EF.ICCID', fid: '2fe2', isDir: false }] };
		return { success: false, exists: false, error: 'no card session', connected: false };
	};
	try {
		await assert.rejects(profilerWalkFileSet(), /no card session/);
	} finally {
		delete global.pysimFetch;
		delete global.pysimCustomFiles;
	}
});

test('a tree error propagates instead of silently under-reporting', async () => {
	global.pysimCustomFiles = [];
	global.pysimFetch = async () => { throw new Error('tree failed'); };
	try {
		await assert.rejects(profilerWalkTree(), /tree failed/);
		await assert.rejects(profilerWalkFileSet(), /tree failed/);
	} finally {
		delete global.pysimFetch;
		delete global.pysimCustomFiles;
	}
});

test('the extra-file block hides when empty and notes a walk failure', () => {
	global.t = s => s;
	try {
		assert.strictEqual(profilerExtraFilesHtml(null), '');
		assert.strictEqual(profilerExtraFilesHtml({ files: [] }), '');
		const note = profilerExtraFilesHtml({ files: [], error: 'no card session' });
		assert.ok(note.includes('could not be checked') && note.includes('no card session'), note);
	} finally {
		delete global.t;
	}
});

test('the results header counts the extra files', () => {
	global.t = s => s;
	const els = {};
	global.document = { getElementById: id => (els[id] || (els[id] = { textContent: '', innerHTML: '' })) };
	profilerResults = [{ path: 'MF/2FE2', status: 'pass', checks: [] }];
	profilerResultsHeader = { kind: 'profile', from: 'P', to: '8970' };
	profilerResultsLabels = null;
	_profilerMismatchOnly = false;
	profilerRunInfo = { files: [{ path: 'MF/6F07' }, { path: 'MF/6F08' }] };
	global.pysimCustomFiles = [];
	try {
		profilerRenderResultsView();
		assert.ok(els['profiler-summary'].innerHTML.includes('Extra files:'),
			els['profiler-summary'].innerHTML);
		assert.ok(els['profiler-extra-files'].innerHTML.includes('MF/6F07'));
		assert.ok(els['profiler-extra-files'].innerHTML.includes('(2)'));
		// without extras both the count and the block are gone
		profilerRunInfo = { files: [] };
		profilerRenderResultsView();
		assert.ok(!els['profiler-summary'].innerHTML.includes('Extra files:'));
		assert.strictEqual(els['profiler-extra-files'].innerHTML, '');
	} finally {
		delete global.document;
		delete global.t;
		delete global.pysimCustomFiles;
		profilerResults = null;
		profilerRunInfo = null;
		profilerResultsHeader = null;
	}
});

test('the snapshot comparison keeps failing on extra files', () => {
	const master = { files: [{ path: 'MF/2FE2' }] };
	const check = { files: [{ path: 'MF/2FE2' }, { path: 'MF/6F07' }] };
	const extra = profilerExtraFileResults(master, check);
	assert.strictEqual(extra.length, 1);
	assert.strictEqual(extra[0].path, 'MF/6F07');
	assert.strictEqual(extra[0].status, 'fail');
	assert.deepStrictEqual(extra[0].checks,
		[{ label: 'extra file', expected: 'absent', actual: 'present', ok: false }]);
});

test('the profile run computes the extra set, the comparison does not', () => {
	const fn = extractFunc(html, 'profilerRunProfile', true);
	assert.match(fn, /source\.extraFiles/);
	assert.match(fn, /Checking the file set:/);
	assert.match(fn, /!extraResults/);
	assert.match(fn, /profilerRunInfo = null/);
});

test('Check card with a null source defaults to the live source and walks', async () => {
	// The runtime path: profilerCheck passes null ("the live card"), and both
	// the rules and the extra-file walk must share the default source
	// (v4.5.0: the walk used to dereference the null and throw after the last
	// rule, leaving the cleared report empty).
	global.t = s => s;
	const els = {};
	global.document = {
		getElementById: id => (els[id] || (els[id] = { textContent: '', innerHTML: '' })),
	};
	const origSource = profilerLiveSource;
	const origSetView = profilerSetView;
	let walked = 0;
	profilerLiveSource = () => ({
		extraFiles: async (rulePaths, onProgress) => {
			walked += 1;
			if (onProgress) onProgress(1, 1);
			return [{ path: 'MF/6F07', name: 'EF.IMSI' }];
		},
	});
	profilerSetView = () => {};
	// local, so the two stubbed profilerCheck tests keep their global stub
	eval(extractFunc(html, 'profilerRunProfile', true));
	try {
		await assert.doesNotReject(profilerRunProfile({ name: 'P', rules: [] },
			null, { kind: 'profile', from: 'P', to: '8970' }, null,
			{ expected: 'P', actual: '8970', prefix: true }));
		assert.strictEqual(walked, 1);
		assert.ok(els['profiler-extra-files'].innerHTML.includes('MF/6F07'),
			els['profiler-extra-files'].innerHTML);
		assert.ok(els['profiler-summary'].innerHTML.includes('Extra files:'),
			els['profiler-summary'].innerHTML);
	} finally {
		profilerLiveSource = origSource;
		profilerSetView = origSetView;
		delete global.document;
		delete global.t;
		profilerResults = null;
		profilerResultsHeader = null;
		profilerResultsLabels = null;
		profilerRunInfo = null;
	}
});

// ---- the bulk rule toolbar (v4.5.0 round 3) ------------------------------

test('the bulk toolbar selects all, none and reports the count', () => {
	global.t = s => s;
	global.profilerDraft = { rules: [{ type: 'file', path: 'A' }, { type: 'file', path: 'B' }] };
	_profilerRuleSel = new Set([0]);
	_profilerBulkMsg = '';
	try {
		const html = profilerBulkToolbarHtml();
		assert.ok(html.includes('Selected: 1 / 2'), html);
		for (const action of ['profilerBulkSelectAll(true)', 'profilerBulkSelectAll(false)',
			'profilerBulkContents(false)', 'profilerBulkContents(true)',
			'profilerBulkAccess(false)', 'profilerBulkAccess(true)']) {
			assert.ok(html.includes(action), action);
		}
	} finally {
		delete global.t;
		delete global.profilerDraft;
		_profilerRuleSel = new Set();
	}
});

test('the bulk actions only touch the selected rules', () => {
	let renders = 0;
	global.profilerRenderEditor = () => { renders += 1; };
	global.t = s => s;
	global.profilerDraft = { rules: [
		{ type: 'file', path: 'A', content: { mode: 'exact', kind: 'transparent', expected: 'AA' },
		  accessRules: { expected: ['r1'] } },
		{ type: 'file', path: 'B', content: null, accessRules: null },
		{ type: 'file', path: 'C', content: { mode: 'exact', kind: 'transparent', expected: 'CC' },
		  accessRules: { expected: ['r3'], enabled: false } },
	] };
	_profilerRuleSel = new Set();
	_profilerBulkMsg = '';
	try {
		profilerBulkSelectAll(true);
		assert.strictEqual(_profilerRuleSel.size, 3);
		assert.strictEqual(renders, 1);
		profilerBulkSelectAll(false);
		assert.strictEqual(_profilerRuleSel.size, 0);
		// contents off across A (content), B (none), C (content)
		profilerBulkSelectAll(true);
		profilerBulkContents(false);
		assert.strictEqual(global.profilerDraft.rules[0].content, null);
		assert.strictEqual(global.profilerDraft.rules[2].content, null);
		assert.ok(_profilerBulkMsg.includes('Changed 2, skipped 1'), _profilerBulkMsg);
		// contents on restores nothing (the captured data was dropped)
		profilerBulkContents(true);
		assert.ok(_profilerBulkMsg.includes('Changed 0, skipped 3'), _profilerBulkMsg);
		// the per-rule checkbox toggles the set
		profilerBulkSelectAll(false);
		profilerRuleSelect(1, true);
		assert.deepStrictEqual([..._profilerRuleSel], [1]);
		profilerRuleSelect(1, false);
		assert.strictEqual(_profilerRuleSel.size, 0);
		// access off: A is disabled, C already disabled (unchanged), B skipped
		profilerBulkSelectAll(true);
		_profilerBulkMsg = '';
		profilerBulkAccess(false);
		assert.strictEqual(global.profilerDraft.rules[0].accessRules.enabled, false);
		assert.deepStrictEqual(global.profilerDraft.rules[0].accessRules.expected, ['r1'],
			'the captured rules are preserved');
		assert.ok(_profilerBulkMsg.includes('Changed 1, skipped 2'), _profilerBulkMsg);
		// access on clears the flag on both disabled blocks
		_profilerBulkMsg = '';
		profilerBulkAccess(true);
		assert.ok(!('enabled' in global.profilerDraft.rules[0].accessRules));
		assert.ok(!('enabled' in global.profilerDraft.rules[2].accessRules));
		assert.ok(_profilerBulkMsg.includes('Changed 2, skipped 1'), _profilerBulkMsg);
	} finally {
		delete global.profilerRenderEditor;
		delete global.t;
		delete global.profilerDraft;
		_profilerRuleSel = new Set();
		_profilerBulkMsg = '';
	}
});

test('deleting a rule shifts the bulk selection', () => {
	global.profilerRenderEditor = () => {};
	global.profilerDraft = { rules: [{ type: 'file' }, { type: 'file' }, { type: 'file' }] };
	_profilerRuleSel = new Set([0, 2]);
	try {
		profilerDeleteRule(0);
		assert.strictEqual(global.profilerDraft.rules.length, 2);
		// the deleted index leaves the set; the later rule shifts down
		assert.deepStrictEqual([..._profilerRuleSel], [1]);
	} finally {
		delete global.profilerRenderEditor;
		delete global.profilerDraft;
		_profilerRuleSel = new Set();
	}
});

test('the editor wires the bulk toolbar and the per-rule checkboxes', () => {
	assert.ok(html.includes('id="profiler-bulk"'));
	assert.ok(html.includes('data-profiler-rule-sel="'));
	for (const fn of ['profilerBulkSelectAll', 'profilerBulkContents',
		'profilerBulkAccess', 'profilerRuleSelect']) {
		assert.ok(html.includes('function ' + fn + '('), fn);
	}
	assert.match(html, /onclick="profilerBulkContents\(false\)"/);
	assert.match(html, /onclick="profilerBulkAccess\(true\)"/);
});

test('the bulk checkbox updates only the toolbar and the editor keeps the scroll', () => {
	global.t = s => s;
	const els = { 'profiler-bulk': { innerHTML: '' }, 'profiler-rules': { innerHTML: '' } };
	global.document = { getElementById: id => els[id] || null };
	global.profilerDraft = { rules: [{ type: 'file', path: 'A' }, { type: 'file', path: 'B' }] };
	// the editor's rule body is outside this suite's scope: stub it
	global.profilerRenderRule = (i, r) => '<div data-rule="' + i + '">' + r.path + '</div>';
	const origWindow = global.window;
	global.window = { scrollY: 480, calls: [], scrollTo(x, y) { this.calls.push([x, y]); } };
	_profilerRuleSel = new Set();
	_profilerBulkMsg = '';
	eval(extractFunc(html, 'profilerRenderEditor'));
	try {
		profilerRenderEditor();
		assert.deepStrictEqual(global.window.calls, [[0, 480]], 'the re-render restores the scroll');
		const rendered = els['profiler-rules'].innerHTML;
		assert.ok(rendered.includes('data-rule="1"'), rendered);
		// a checkbox click updates the toolbar count only: no full re-render
		// (which would reset the scroll and the checkbox's focus)
		profilerRuleSelect(0, true);
		assert.deepStrictEqual([..._profilerRuleSel], [0]);
		assert.ok(els['profiler-bulk'].innerHTML.includes('Selected: 1 / 2'),
			els['profiler-bulk'].innerHTML);
		assert.strictEqual(els['profiler-rules'].innerHTML, rendered);
		assert.deepStrictEqual(global.window.calls, [[0, 480]]);
	} finally {
		if (origWindow === undefined) delete global.window;
		else global.window = origWindow;
		delete global.profilerRenderRule;
		delete global.profilerDraft;
		delete global.document;
		delete global.t;
		_profilerRuleSel = new Set();
	}
});

test('a walk failure renders the rule verdicts and the amber note', async () => {
	// The extra-file walk is informational: a card that goes away mid-walk
	// must not lose the rules' report (v4.5.0).
	global.t = s => s;
	global.pysimCustomFiles = [];
	const els = {};
	global.document = {
		getElementById: id => (els[id] || (els[id] = { textContent: '', innerHTML: '' })),
	};
	const origSetView = profilerSetView;
	profilerSetView = () => {};
	eval(extractFunc(html, 'profilerRunProfile', true));
	const source = {
		select: async () => ({ exists: true, name: 'EF.ICCID',
			file_type: 'transparent', file_size: 2, record_len: null, num_of_rec: null }),
		read: async () => ({ success: true, data: 'AABB' }),
		extraFiles: async () => { throw new Error('card gone mid-walk'); },
	};
	const rule = { type: 'file', path: 'MF/2FE2', name: 'EF.ICCID',
		fileType: 'transparent', fileSize: 2, fciMode: 'type_size',
		content: { mode: 'exact', kind: 'transparent', expected: 'AABB' } };
	try {
		await profilerRunProfile({ name: 'P', rules: [rule] }, source,
			{ kind: 'profile', from: 'P', to: '8970' }, null,
			{ expected: 'P', actual: '8970', prefix: true });
		assert.ok(els['profiler-report'].innerHTML.includes('MF/2FE2'),
			els['profiler-report'].innerHTML);
		assert.ok(els['profiler-summary'].innerHTML.includes('1 passed'),
			els['profiler-summary'].innerHTML);
		const note = els['profiler-extra-files'].innerHTML;
		assert.ok(note.includes('The file set could not be checked'), note);
		assert.ok(note.includes('card gone mid-walk'), note);
		assert.strictEqual(els['profiler-summary'].innerHTML.includes('Extra files:'), false);
	} finally {
		profilerSetView = origSetView;
		delete global.document;
		delete global.t;
		delete global.pysimCustomFiles;
		profilerResults = null;
		profilerResultsHeader = null;
		profilerResultsLabels = null;
		profilerRunInfo = null;
	}
});

// ---- the ARR label normalisation and the capture-time resolver (v4.5.0 fix)

test('the ARR resolution folds AID and symbolic DF labels', () => {
	const ref = fcpArrRefFromFci(CREATE_ARR_FCI);
	const sym = { fid: '6F06', path: 'ADF.USIM/6F06', records: ['8001019000'] };
	const aid = { fid: '6F06', path: 'A0000000871002/6F06', records: ['8001019000'] };
	// a card-tree rule path is AID-rooted while the equip cache is symbolic
	let got = fcpArrRules(ref, [sym], 'A0000000871002/6F07');
	assert.strictEqual(got.found, true);
	assert.strictEqual(got.rules.length, 1);
	// a symbolic rule path with an AID-rooted copy (a snapshot's own form)
	got = fcpArrRules(ref, [aid], 'ADF.USIM/6F07');
	assert.strictEqual(got.found, true);
	assert.strictEqual(got.rules.length, 1);
	// the full AID (with the PIX) folds too
	got = fcpArrRules(ref, [sym], 'A0000000871002FF49FF0589/6F07');
	assert.strictEqual(got.found, true);
});

test('the live capture resolves an AID-rooted rule against the symbolic cache', async () => {
	_pysimCardSession = 8;
	_pysimArrCache = null;
	_pysimArrResolved = { session: null, byDf: {} };
	const cache = [{ fid: '6F06', path: 'ADF.USIM/6F06', records: ['8001019000'] }];
	const calls = mockFetch({
		'/api/select': () => ({ name: 'EF.IMSI', fid: '6F07', file_type: 'transparent',
			file_size: 9, record_len: null, num_of_rec: null, exists: true, fci_hex: CREATE_ARR_FCI }),
		'/api/arr': () => ({ ok: true, arrs: cache }),
		'/api/read': () => ({ success: true, data: '082905911234567890' }),
	});
	const rule = await profilerBuildFileRule('A0000000871002/6F07', { fid: '6F07', name: 'EF.IMSI' },
		new Set(), new Set(), 'type_size');
	assert.strictEqual(rule.accessRules.unresolved, undefined, JSON.stringify(rule.accessRules));
	assert.strictEqual(rule.accessRules.expected.length, 1);
	assert.ok(!calls.includes('/api/arr/resolve'), 'the symbolic cache resolves without a read');
	_pysimCardSession = null;
	_pysimArrCache = null;
	_pysimArrResolved = { session: null, byDf: {} };
});

test('the live capture resolves a DF outside the cache on demand', async () => {
	_pysimCardSession = 7;
	_pysimArrCache = null;
	_pysimArrResolved = { session: null, byDf: {} };
	const resolves = [];
	global.pysimFetch = async (path, body) => {
		if (path === '/api/select') return { name: 'EF.SAMPLE', fid: '6F07', file_type: 'transparent',
			file_size: 9, record_len: null, num_of_rec: null, exists: true, fci_hex: CREATE_ARR_FCI };
		if (path === '/api/arr') return { ok: false, arrs: [] };
		if (path === '/api/arr/resolve') {
			resolves.push(body);
			return { ok: true, arr: { fid: '6F06', path: 'MF/7F20/6F06', record_len: 5,
				num_records: 1, records: ['8001019000'] } };
		}
		if (path === '/api/read') return { success: true, data: 'AABB' };
		throw new Error('unexpected fetch: ' + path);
	};
	try {
		const rule = await profilerBuildFileRule('MF/7F20/6F07', { fid: '6F07', name: 'EF.X' },
			new Set(), new Set(), 'type_size');
		assert.strictEqual(rule.accessRules.unresolved, undefined, JSON.stringify(rule.accessRules));
		assert.strictEqual(rule.accessRules.expected.length, 1);
		assert.deepStrictEqual(resolves, [{ df: 'MF/7F20' }]);
		// the creation report does not list it as broken
		const stats = profilerScanStats('card', 'type_size', 'full');
		profilerCollectRuleStats(stats, rule);
		assert.deepStrictEqual(stats.arrUnresolved, []);
		assert.strictEqual(stats.withAccess, 1);
	} finally {
		delete global.pysimFetch;
		_pysimCardSession = null;
		_pysimArrCache = null;
		_pysimArrResolved = { session: null, byDf: {} };
	}
});

test('an access-rules none capture does not read the card', async () => {
	// arrMode 'none' stores no block, so the on-demand EF.ARR read must not
	// happen (v4.5.0): the capture used to resolve the 8B reference first.
	_pysimCardSession = 11;
	_pysimArrCache = { session: 11, arrs: [] };
	_pysimArrResolved = { session: null, byDf: {} };
	const calls = [];
	global.pysimFetch = async (path, body) => {
		calls.push(path);
		if (path === '/api/select') return { name: 'EF.SAMPLE', fid: '6F07',
			file_type: 'transparent', file_size: 9, record_len: null,
			num_of_rec: null, exists: true, fci_hex: CREATE_ARR_FCI };
		if (path === '/api/arr') return { ok: false, arrs: [] };
		if (path === '/api/read') return { success: true, data: 'AABB' };
		throw new Error('unexpected fetch: ' + path);
	};
	try {
		const rule = await profilerBuildFileRule('MF/7F20/6F07',
			{ fid: '6F07', name: 'EF.X' }, new Set(), new Set(), 'type_size',
			new Set(), 'none');
		assert.strictEqual(rule.accessRules, undefined);
		assert.ok(!calls.includes('/api/arr/resolve'), calls.join(', '));
	} finally {
		delete global.pysimFetch;
		_pysimCardSession = null;
		_pysimArrCache = null;
		_pysimArrResolved = { session: null, byDf: {} };
	}
});

test('an ARR copy key names the DF and the FID once', () => {
	// The pre-fix inline key (`segs.pop()` short-circuited by a truthy fid)
	// kept the FID in the path and appended it again: 'ADF.USIM/6F06/6F06'.
	assert.strictEqual(profilerArrCopyKey({ fid: '6F06', path: 'ADF.USIM/6F06' }),
		'ADF.USIM/6F06');
	assert.strictEqual(profilerArrCopyKey({ fid: '2F06', path: 'MF/2F06' }), 'MF/2F06');
	assert.strictEqual(profilerArrCopyKey({ fid: '6F06', path: 'A0000000871002/6F06' }),
		'ADF.USIM/6F06');
	assert.strictEqual(profilerArrCopyKey({ path: 'MF/7F20/6F06' }), 'MF/7F20/6F06');
});

test('the ARR resolver memoises and merges one copy per canonical DF', async () => {
	_pysimCardSession = 9;
	_pysimArrCache = { session: 9, arrs: [
		{ fid: '6F06', path: 'ADF.USIM/6F06', records: ['8001019000'] }] };
	_pysimArrResolved = { session: null, byDf: {} };
	const calls = [];
	global.pysimFetch = async (path, body) => {
		if (path === '/api/arr/resolve') {
			calls.push(body.df);
			return { ok: true, arr: { fid: '6F06', path: 'ADF.USIM/6F06',
				record_len: 5, num_records: 1, records: ['8001019000'] } };
		}
		throw new Error('unexpected fetch: ' + path);
	};
	try {
		// the symbolic name matches the cache copy: no second label is added
		assert.ok(await pysimArrResolve('ADF.USIM'));
		assert.strictEqual(_pysimArrCache.arrs.length, 1);
		// the AID is the same DF: the canonical memo answers without a fetch
		// and the merge still does not add a duplicate
		assert.ok(await pysimArrResolve('A0000000871002'));
		assert.strictEqual(_pysimArrCache.arrs.length, 1);
		assert.deepStrictEqual(calls, ['ADF.USIM']);
	} finally {
		delete global.pysimFetch;
		_pysimCardSession = null;
		_pysimArrCache = null;
		_pysimArrResolved = { session: null, byDf: {} };
	}
});

test('a malformed checked-side SFI is unverifiable, never a pass', async () => {
	const src = fci => ({
		select: async () => ({ exists: true, file_type: 'transparent', file_size: 9,
			record_len: null, num_of_rec: null, fci_hex: fci }),
		read: async () => ({ success: false }),
		arrs: () => [],
	});
	const base = { type: 'file', path: 'MF/2FE2', name: 'EF.ICCID',
		fileType: 'transparent', fileSize: 9, recordLen: null, numRecords: null,
		fciMode: 'type_size_sfi' };
	// null ("not supported") vs a malformed 88: unverifiable
	let res = await profilerRunRule({ ...base, sfi: null }, src('6203880139'));
	assert.strictEqual(res.status, 'error');
	assert.strictEqual(res.checks.find(x => x.label === 'sfi').unverifiable, true);
	// a value vs a malformed 88 is unverifiable too
	res = await profilerRunRule({ ...base, sfi: '07' }, src('6203880139'));
	assert.strictEqual(res.status, 'error');
	let c = res.checks.find(x => x.label === 'sfi');
	assert.strictEqual(c.unverifiable, true);
	// the check keeps the expectation, the source and the actual cause
	assert.strictEqual(c.expected, '07');
	assert.strictEqual(c.source, 'unknown');
	assert.strictEqual(c.detail, 'malformed');
	assert.strictEqual(c.raw, '39');
	// a length > 1 is unknown as well
	res = await profilerRunRule({ ...base, sfi: null }, src('620488020038'));
	assert.strictEqual(res.status, 'error');
	c = res.checks.find(x => x.label === 'sfi');
	assert.strictEqual(c.detail, 'length');
	assert.strictEqual(c.raw, '0038');
});

test('an unverifiable SFI names the actual cause and the raw value', () => {
	global.t = s => s;
	try {
		assert.match(profilerSfiUnknownText({ detail: 'malformed', raw: '39' }),
			/malformed.*88 39/);
		assert.match(profilerSfiUnknownText({ detail: 'range', raw: 'F8' }),
			/out of range.*88 F8/);
		assert.match(profilerSfiUnknownText({ detail: 'length', raw: '0038' }),
			/length over 1 byte.*88 0038/);
		assert.match(profilerSfiUnknownText({ detail: 'not-fcp', body: '0000' }),
			/not an FCP template.*0x0000/);
		assert.match(profilerSfiUnknownText({ detail: 'fid-range', raw: '2FE2' }),
			/low 5 bits.*FID 2FE2/);
		assert.match(profilerSfiUnknownText({ detail: 'no-fid' }),
			/neither an SFI nor a FID/);
	} finally {
		delete global.t;
	}
});

test('the report names the cause and the source of an unverifiable SFI', () => {
	global.t = s => s;
	global.pysimCustomFiles = [];
	try {
		const html = profilerRenderReport([{
			path: 'MF/2FE2', status: 'error',
			checks: [{ label: 'sfi', expected: '07', actual: null, ok: false,
				unverifiable: true, source: 'unknown', detail: 'malformed',
				raw: '39' }],
		}], null);
		assert.ok(html.includes('malformed'), html);
		assert.ok(html.includes('88 39'), html);
		assert.ok(html.includes('expected'), html);
		assert.ok(html.includes('source: unknown'), html);
	} finally {
		delete global.t;
		delete global.pysimCustomFiles;
	}
});

test('an unknown captured SFI is stored as undefined', () => {
	const base = { path: 'MF/2FE2', name: 'EF.ICCID', fileType: 'transparent',
		fileSize: 9, recordLen: null, numRecords: null, content: null };
	let rule = profilerBuildFileRuleFromSnapshot(
		{ ...base, fciHex: '6203880139' }, new Set(), new Set(), 'type_size', new Set(), [], 'full');
	assert.strictEqual(rule.sfi, undefined);
	// the TS 51 011 form (stored on a new snapshot) is "not supported"
	rule = profilerBuildFileRuleFromSnapshot(
		{ ...base, path: 'MF/7F20/6F3A', fciHex: '0000000164', fciForm: 'gsm' },
		new Set(), new Set(), 'type_size', new Set(), [], 'full');
	assert.strictEqual(rule.sfi, null);
	// a valid explicit '88 00' is "not supported" too
	rule = profilerBuildFileRuleFromSnapshot(
		{ ...base, fciHex: '62138202382183026F468A01058B032F06068800' },
		new Set(), new Set(), 'type_size', new Set(), [], 'full');
	assert.strictEqual(rule.sfi, null);
});

test('the creation report lists and counts an unknown SFI', () => {
	global.t = s => s;
	try {
		const stats = profilerScanStats('card', 'type_size_sfi', 'full');
		profilerCollectRuleStats(stats, { path: 'MF/2FE2',
			fciHex: '6203880139', sfi: undefined });
		assert.deepStrictEqual(stats.sfiUnknown,
			[{ path: 'MF/2FE2', value: '39', reason: 'malformed' }]);
		assert.ok(profilerCreateSummaryHtml(stats).includes('SFI could not be determined'));
		const html = profilerCreateListsHtml(stats);
		assert.ok(html.includes('SFI could not be determined'), html);
		assert.ok(html.includes('MF/2FE2'), html);
		assert.ok(html.includes('88 39'), html);
		assert.ok(!html.includes('No problems found'), 'not a clean report: ' + html);
		// a determined SFI (value or not-supported) is not listed
		const okStats = profilerScanStats('card', 'type_size_sfi', 'full');
		profilerCollectRuleStats(okStats, { path: 'MF/6F07',
			fciHex: '62138202382183026F078A01058B032F0606880138', sfi: '07' });
		profilerCollectRuleStats(okStats, { path: 'MF/6F46',
			fciHex: '62138202382183026F468A01058B032F06068800', sfi: null });
		assert.strictEqual(okStats.sfiUnknown.length, 0);
	} finally {
		delete global.t;
	}
});

test('a scan whose FCI mode does not check the SFI lists no unknown SFI', () => {
	// The default type_size scan of a proprietary card used to list every
	// file in "SFI could not be determined" although the profile never checks
	// the SFI, and the clean line was suppressed (v4.5.0).
	global.t = s => s;
	try {
		const stats = profilerScanStats('card', 'type_size', 'full');
		profilerCollectRuleStats(stats, { path: 'MF/2FE2',
			fciHex: '6203880139', sfi: undefined });
		assert.deepStrictEqual(stats.sfiUnknown, []);
		const html = profilerCreateListsHtml(Object.assign({}, stats,
			{ services: { tables: 1, missing: [], unchecked: [] } }));
		assert.ok(!html.includes('SFI could not be determined'), html);
		assert.ok(html.includes('No problems found'), html);
		// the SFI-checking mode still reports it
		const sfiStats = profilerScanStats('card', 'type_size_sfi', 'full');
		profilerCollectRuleStats(sfiStats, { path: 'MF/2FE2',
			fciHex: '6203880139', sfi: undefined });
		assert.strictEqual(sfiStats.sfiUnknown.length, 1);
	} finally {
		delete global.t;
	}
});

test('the creation report shows a services-check exception', () => {
	global.t = s => s;
	try {
		const html = profilerCreateListsHtml({ services: {
			tables: 0, missing: [], unchecked: [], error: 'boom' } });
		assert.ok(html.includes('The services check failed'), html);
		assert.ok(html.includes('boom'), html);
		assert.ok(!html.includes('services check was skipped'), html);
		assert.ok(!html.includes('No problems found'),
			'a services error must not read as clean: ' + html);
	} finally {
		delete global.t;
	}
});

test('the SFI input rejects non-hex characters with a hint', () => {
	global.t = s => s;
	const input = { value: '0G' };
	const msg = { textContent: '' };
	global.document = { getElementById: id => (id === 'profiler-sfi-msg-0' ? msg : null) };
	global.profilerDraft = { rules: [{ type: 'file', path: 'MF/2FE2' }] };
	_profilerSfiMsg = {};
	try {
		profilerUpdateRuleSfi(0, '0G', input);
		// the non-hex character is stripped and the partial digit stays
		// typeable, but a 1-digit value is not stored
		assert.strictEqual(input.value, '0');
		assert.strictEqual(global.profilerDraft.rules[0].sfi, undefined);
		assert.strictEqual(msg.textContent, 'Only hex digits 0-9 and A-F are allowed');
		// a later valid value is normalised and clears the hint
		input.value = '1e';
		profilerUpdateRuleSfi(0, '1e', input);
		assert.strictEqual(input.value, '1E');
		assert.strictEqual(global.profilerDraft.rules[0].sfi, '1E');
		assert.strictEqual(msg.textContent, '');
		assert.ok(!('0' in _profilerSfiMsg));
		// an explicit clear is "not supported"
		profilerUpdateRuleSfi(0, '', input);
		assert.strictEqual(global.profilerDraft.rules[0].sfi, null);
	} finally {
		delete global.t;
		delete global.document;
		delete global.profilerDraft;
		_profilerSfiMsg = {};
	}
});

test('the SFI input refuses a code outside 1..30 without rewriting the draft', () => {
	global.t = s => s;
	const msg = { textContent: '' };
	global.document = { getElementById: () => msg };
	global.profilerDraft = { rules: [{ type: 'file', path: 'MF/2FE2', sfi: '07' }] };
	_profilerSfiMsg = {};
	try {
		for (const bad of ['00', '1F', '38', 'AB', 'a0']) {
			const input = { value: bad };
			profilerUpdateRuleSfi(0, bad, input);
			// a refused code is not "not supported": the draft keeps its value
			// and the field snaps back to it
			assert.strictEqual(global.profilerDraft.rules[0].sfi, '07', bad);
			assert.strictEqual(input.value, '07', bad);
			assert.strictEqual(msg.textContent, 'The SFI must be 01..1E (1..30)', bad);
			assert.strictEqual(_profilerSfiMsg[0], 'The SFI must be 01..1E (1..30)', bad);
		}
		// a partial digit is not stored and does not leave a hint behind
		let input = { value: '1' };
		profilerUpdateRuleSfi(0, '1', input);
		assert.strictEqual(global.profilerDraft.rules[0].sfi, '07');
		assert.strictEqual(input.value, '1');
		assert.strictEqual(msg.textContent, '');
		assert.ok(!('0' in _profilerSfiMsg));
		// the range ends are accepted
		for (const good of ['01', '1e']) {
			input = { value: good };
			profilerUpdateRuleSfi(0, good, input);
			assert.strictEqual(global.profilerDraft.rules[0].sfi, good.toUpperCase(), good);
			assert.strictEqual(input.value, good.toUpperCase(), good);
			assert.strictEqual(msg.textContent, '', good);
		}
		// an explicit clear is the "not supported" state
		profilerUpdateRuleSfi(0, '', input);
		assert.strictEqual(global.profilerDraft.rules[0].sfi, null);
	} finally {
		delete global.t;
		delete global.document;
		delete global.profilerDraft;
		_profilerSfiMsg = {};
	}
});

test('a rejected SFI hint survives the editor re-render', () => {
	// the transient map feeds the per-rule span, which the onchange re-render
	// rebuilds (a plain #profiler-sfi-msg write would be wiped)
	assert.match(html, /id="profiler-sfi-msg-' \+ i \+ '"[^\n]*_profilerSfiMsg\[i\]/);
});

test('the SFI hint is stored untranslated and translated at render', () => {
	// The hint must follow a language switch: store the key, translate at
	// render (v4.5.0).
	global.t = s => 'RU ' + s;
	const msg = { textContent: '' };
	const input = { value: '0G' };
	global.document = { getElementById: () => msg };
	global.profilerDraft = { rules: [{ type: 'file', path: 'MF/2FE2' }] };
	_profilerSfiMsg = {};
	try {
		profilerUpdateRuleSfi(0, '0G', input);
		assert.strictEqual(_profilerSfiMsg[0], 'Only hex digits 0-9 and A-F are allowed');
		assert.strictEqual(msg.textContent, 'RU Only hex digits 0-9 and A-F are allowed');
	} finally {
		delete global.t;
		delete global.document;
		delete global.profilerDraft;
		_profilerSfiMsg = {};
	}
	assert.match(html, /t\(_profilerSfiMsg\[i\]\)/,
		'the rule editor translates the stored key');
});

test('the SFI hint is dropped on a rule delete and an FCI-mode switch', () => {
	global.t = s => s;
	global.profilerRenderEditor = () => {};
	global.profilerDraft = { rules: [
		{ type: 'file', path: 'A', fciMode: 'type_size_sfi' },
		{ type: 'file', path: 'B', fciMode: 'type_size_sfi' },
	] };
	_profilerSfiMsg = {
		0: 'Only hex digits 0-9 and A-F are allowed',
		1: 'The SFI must be 01..1E (1..30)',
	};
	_profilerRuleSel = new Set();
	try {
		// a delete shifts the indices: a stale hint would land on the wrong rule
		profilerDeleteRule(0);
		assert.deepStrictEqual(_profilerSfiMsg, {});
		_profilerSfiMsg = { 0: 'The SFI must be 01..1E (1..30)' };
		// the hint belongs to the mode's input, so a mode switch drops it
		profilerUpdateRuleFciMode(0, 'exact');
		assert.strictEqual(global.profilerDraft.rules[0].fciMode, 'exact');
		assert.deepStrictEqual(_profilerSfiMsg, {});
	} finally {
		delete global.profilerRenderEditor;
		delete global.profilerDraft;
		delete global.t;
		_profilerSfiMsg = {};
		_profilerRuleSel = new Set();
	}
});

test('profilerScanRefreshOptions re-translates mask labels without touching checkbox state', () => {
	global.t = s => (s === 'Match first 4 bytes for' ? 'FIRST4' : s);
	const span = { textContent: '' };
	const cb = {
		checked: true,
		parentElement: { querySelector: sel => (sel === 'span' ? span : null) },
		getAttribute: () => '6F07',
	};
	global.document = {
		querySelectorAll: sel => (sel === '#profiler-scan-mask input[data-mask-fid]' ? [cb] : []),
	};
	profilerScanRefreshOptions();
	assert.strictEqual(span.textContent, 'FIRST4 EF.IMSI');
	assert.strictEqual(cb.checked, true);
	delete global.document;
	delete global.t;
});


function snapFile(path, extra) {
	return {
		path: path, name: 'EF.X', fileType: 'transparent', fileSize: 4,
		recordLen: null, numRecords: null, fciHex: '621082024021',
		content: { kind: 'transparent', data: 'AABB' }, ...(extra || {}),
	};
}

test('profilerSnapshotSource selects file metadata by path (case-insensitive)', async () => {
	const src = profilerSnapshotSource({ files: [snapFile('MF/7F20/6F3A')] });
	const sel = await src.select('mf/7f20/6f3a');
	assert.strictEqual(sel.exists, true);
	assert.strictEqual(sel.file_type, 'transparent');
	assert.strictEqual(sel.file_size, 4);
	assert.strictEqual(sel.fci_hex, '621082024021');
});

test('profilerSnapshotSource reports a missing file as not existing', async () => {
	const src = profilerSnapshotSource({ files: [snapFile('MF/7F20/6F3A')] });
	assert.deepStrictEqual(await src.select('MF/6F07'), { exists: false });
});

test('profilerSnapshotSource read returns captured transparent data and records', async () => {
	const src = profilerSnapshotSource({ files: [
		snapFile('MF/6F3A'),
		snapFile('MF/6F3B', { fileType: 'linear_fixed', fileSize: null, recordLen: 2, numRecords: 1, content: { kind: 'record', records: [{ num: 1, data: 'AABB' }] } }),
	] });
	assert.strictEqual((await src.read('MF/6F3A')).data, 'AABB');
	assert.deepStrictEqual((await src.read('MF/6F3B')).records, [{ num: 1, data: 'AABB' }]);
});

test('profilerSnapshotSource flags uncaptured contents', async () => {
	const src = profilerSnapshotSource({ files: [snapFile('MF/6F3A', { content: null })] });
	assert.deepStrictEqual(await src.read('MF/6F3A'), { success: false, sw: 'not-captured' });
});

test('profilerRunRule against a snapshot passes on matching metadata and content', async () => {
	const src = profilerSnapshotSource({ files: [snapFile('MF/6F3A')] });
	const res = await profilerRunRule({ path: 'MF/6F3A', fileType: 'transparent', fileSize: 4, fciMode: 'type_size', content: { mode: 'exact', kind: 'transparent', expected: 'AABB' } }, src);
	assert.strictEqual(res.status, 'pass');
});

test('profilerRunRule against a snapshot fails on a missing file', async () => {
	const src = profilerSnapshotSource({ files: [] });
	const res = await profilerRunRule({ path: 'MF/6F3A' }, src);
	assert.strictEqual(res.status, 'fail');
	assert.ok(res.checks.some(c => c.label === 'exists' && c.ok === false));
});

test('profilerRunRule against a snapshot fails on metadata mismatch', async () => {
	const src = profilerSnapshotSource({ files: [snapFile('MF/6F3A', { fileSize: 9, fciHex: '621082024022' })] });
	const res = await profilerRunRule({ path: 'MF/6F3A', fileType: 'transparent', fileSize: 4, fciMode: 'exact', fciHex: '621082024021' }, src);
	assert.strictEqual(res.status, 'fail');
	assert.ok(res.checks.some(c => c.label === 'fileSize' && c.ok === false));
	assert.ok(res.checks.some(c => c.label === 'fci' && c.ok === false));
});

test('profilerRunRule against a snapshot reports uncaptured content as an error', async () => {
	global.t = s => s;
	const src = profilerSnapshotSource({ files: [snapFile('MF/6F3A', { content: null })] });
	const res = await profilerRunRule({ path: 'MF/6F3A', fileType: 'transparent', fileSize: 4, content: { mode: 'exact', kind: 'transparent', expected: 'AABB' } }, src);
	assert.strictEqual(res.status, 'error');
	assert.strictEqual(res.error, 'Content not captured in snapshot');
	assert.ok(res.checks.some(c => c.label === 'content' && c.ok === false));
	delete global.t;
});

test('profilerVisibleResults hides passing files when mismatch-only is on', () => {
	const results = [{ status: 'pass' }, { status: 'fail' }, { status: 'error' }, { status: 'pass' }];
	assert.strictEqual(profilerVisibleResults(results, false).length, 4);
	assert.deepStrictEqual(profilerVisibleResults(results, true).map(r => r.status), ['fail', 'error']);
	assert.strictEqual(profilerVisibleResults([{ status: 'pass' }], true).length, 0);
});

// --- snapshot comparison ---

function masterSnap(files) {
	return { files: files };
}

test('profilerRulesFromSnapshot builds exact-FCI rules from the master snapshot', () => {
	const master = masterSnap([
		snapFile('MF/7F20/6F07', { name: 'EF.IMSI', fileSize: 9, content: { kind: 'transparent', data: '082905911234567890' } }),
		snapFile('MF/6F3A', { fileType: 'linear_fixed', fileSize: null, recordLen: 2, numRecords: 1, content: { kind: 'record', records: [{ num: 1, data: 'AABB' }] } }),
		snapFile('MF/6F3B', { content: null }),
	]);
	const rules = profilerRulesFromSnapshot(master);
	assert.strictEqual(rules.length, 3);
	assert.strictEqual(rules[0].fciMode, 'exact');
	assert.strictEqual(rules[0].fciHex, '621082024021');
	assert.deepStrictEqual(rules[0].content, { mode: 'exact', kind: 'transparent', expected: '082905911234567890' });
	assert.deepStrictEqual(rules[1].content, { mode: 'exact', kind: 'record', records: [{ num: 1, data: 'AABB' }] });
	assert.strictEqual(rules[2].content, null);
});

test('snapshot comparison is always exact (no IMSI/ICCID masking)', async () => {
	const files = [snapFile('MF/7F20/6F07', { name: 'EF.IMSI', fileSize: 9, content: { kind: 'transparent', data: '082905911234567890' } })];
	const rules = profilerRulesFromSnapshot(masterSnap(files));
	assert.deepStrictEqual(rules[0].content,
		{ mode: 'exact', kind: 'transparent', expected: '082905911234567890' });
	const same = profilerSnapshotSource(masterSnap([
		snapFile('MF/7F20/6F07', { name: 'EF.IMSI', fileSize: 9, content: { kind: 'transparent', data: '082905911234567890' } })]));
	const other = profilerSnapshotSource(masterSnap([
		snapFile('MF/7F20/6F07', { name: 'EF.IMSI', fileSize: 9, content: { kind: 'transparent', data: '082905911234567891' } })]));
	assert.strictEqual((await profilerRunRule(rules[0], same)).status, 'pass');
	const res = await profilerRunRule(rules[0], other);
	assert.strictEqual(res.status, 'fail');
	assert.ok(res.checks.some(c => c.label === 'content' && c.ok === false));
});

test('snapshot comparison passes on an identical snapshot', async () => {
	const files = [snapFile('MF/7F20/6F07', { name: 'EF.IMSI', fileSize: 9, content: { kind: 'transparent', data: '082905911234567890' } })];
	const rules = profilerRulesFromSnapshot(masterSnap(files));
	const source = profilerSnapshotSource(masterSnap(files.map(f => ({ ...f }))));
	for (const r of rules) {
		assert.strictEqual((await profilerRunRule(r, source)).status, 'pass');
	}
});

test('snapshot comparison fails on a contents difference', async () => {
	const master = masterSnap([snapFile('MF/6F3A')]);
	const check = masterSnap([snapFile('MF/6F3A', { content: { kind: 'transparent', data: 'CCDD' } })]);
	const rules = profilerRulesFromSnapshot(master);
	const res = await profilerRunRule(rules[0], profilerSnapshotSource(check));
	assert.strictEqual(res.status, 'fail');
	assert.ok(res.checks.some(c => c.label === 'content' && c.ok === false));
});

test('profilerExtraFileResults reports files missing from the master', () => {
	const master = masterSnap([snapFile('MF/6F3A')]);
	const check = masterSnap([snapFile('MF/6f3a'), snapFile('MF/6F3B')]);
	const extras = profilerExtraFileResults(master, check);
	assert.strictEqual(extras.length, 1);
	assert.strictEqual(extras[0].path, 'MF/6F3B');
	assert.strictEqual(extras[0].status, 'fail');
	assert.deepStrictEqual(extras[0].checks, [{ label: 'extra file', expected: 'absent', actual: 'present', ok: false }]);
});

test('profilerScanNameKeydown starts the scan on Enter only', () => {
	const btn = { disabled: false };
	global.document = { getElementById: () => btn };
	let started = 0;
	global.profilerScanStart = () => { started++; };
	let prevented = 0;
	profilerScanNameKeydown({ key: 'Enter', preventDefault: () => prevented++ });
	profilerScanNameKeydown({ key: 'a', preventDefault: () => prevented++ });
	assert.strictEqual(started, 1);
	assert.strictEqual(prevented, 1);
	btn.disabled = true;
	profilerScanNameKeydown({ key: 'Enter', preventDefault: () => prevented++ });
	assert.strictEqual(started, 1);
	assert.strictEqual(prevented, 1);
	delete global.document;
	delete global.profilerScanStart;
});

// --- snapshot command timings ---

test('profilerTimingStats computes min, max and average', () => {
	assert.deepStrictEqual(profilerTimingStats([10, 20, 30]), { min: 10, max: 30, avg: 20, count: 3 });
	assert.deepStrictEqual(profilerTimingStats([7, 7.5, 8]), { min: 7, max: 8, avg: 7.5, count: 3 });
	assert.strictEqual(profilerTimingStats([]), null);
	assert.strictEqual(profilerTimingStats(null), null);
});

test('profilerFormatMs formats milliseconds and seconds', () => {
	assert.strictEqual(profilerFormatMs(12), '12 ms');
	assert.strictEqual(profilerFormatMs(999), '999 ms');
	assert.strictEqual(profilerFormatMs(1500), '1.50 s');
	assert.strictEqual(profilerFormatMs(null), 'n/a');
});

test('profilerTimingAccumulator aggregates per command type', () => {
	const acc = profilerTimingAccumulator();
	acc.add('select', 10);
	acc.add('select', 20);
	acc.add('read_record', 5);
	acc.add('bogus', 1);
	assert.deepStrictEqual(acc.stats(), {
		select: { min: 10, max: 20, avg: 15, count: 2 },
		read_record: { min: 5, max: 5, avg: 5, count: 1 },
	});
});

test('profilerBuildSnapshotFile records per-command timings', async () => {
	const acc = profilerTimingAccumulator();
	mockFetch({
		'/api/select': () => ({ exists: true, name: 'EF.ADN', file_type: 'linear_fixed', file_size: null, record_len: 2, num_of_rec: 2,
			apdu_times: [{ type: 'select', ms: 5 }, { type: 'select', ms: 7 }] }),
		'/api/read': () => ({ success: true, file_type: 'linear_fixed', records: [{ num: 1, data: 'AA' }, { num: 2, data: 'BB' }],
			apdu_times: [{ type: 'select', ms: 4 }, { type: 'read_record', ms: 11 }, { type: 'read_record', ms: 13 }] }),
	});
	const file = await profilerBuildSnapshotFile('MF/6F3A', { name: 'EF.ADN' }, acc);
	assert.deepStrictEqual(file.timing, { select_ms: 12, read_ms: 24 });
	assert.strictEqual(file.content.records[0].ms, 11);
	assert.strictEqual(file.content.records[1].ms, 13);
	const stats = acc.stats();
	assert.strictEqual(stats.select.count, 2);
	assert.strictEqual(stats.read_record.count, 2);
});

test('profilerBuildSnapshotFile without apdu_times has empty timing', async () => {
	mockFetch({
		'/api/select': () => ({ exists: true, name: 'EF.ADN', file_type: 'transparent', file_size: 2, record_len: null, num_of_rec: null }),
		'/api/read': () => ({ success: true, file_type: 'transparent', data: 'AABB' }),
	});
	const file = await profilerBuildSnapshotFile('MF/6F3A', { name: 'EF.ADN' }, null);
	assert.strictEqual(file.timing, null);
	assert.deepStrictEqual(file.content, { kind: 'transparent', data: 'AABB' });
});

test('profilerRenderSnapshotSummary shows counts, scan time and stats', () => {
	global.t = s => s;
	const snap = {
		files: [
			{ content: { kind: 'record', records: [{ num: 1, data: 'AA', ms: 5 }, { num: 2, data: 'BB', ms: 7 }] } },
			{ content: { kind: 'transparent', data: 'AA' } },
		],
		timing: {
			select: { min: 3, max: 9, avg: 6, count: 3 },
			read_record: { min: 5, max: 7, avg: 6, count: 2 },
			total_ms: 1500,
		},
	};
	const html = profilerRenderSnapshotSummary(snap);
	assert.ok(html.includes('Files: <b>2</b>'), html);
	assert.ok(html.includes('Records: <b>2</b>'), html);
	assert.ok(html.includes('Scan time: <b>1.50 s</b>'), html);
	assert.ok(html.includes('Select: min 3 ms'), html);
	assert.ok(html.includes('Read record: min 5 ms'), html);
	assert.ok(!html.includes('Read binary'), html);
	delete global.t;
});

test('profilerRenderSnapshotSummary notes missing timing data', () => {
	global.t = s => s;
	const html = profilerRenderSnapshotSummary({ files: [], timing: undefined });
	assert.ok(html.includes('Files: <b>0</b>'), html);
	assert.ok(html.includes('No timing data'), html);
	delete global.t;
});

test('profilerSnapshotCountLabel appends the scan time when available', () => {
	global.t = s => (s === 'scanned in' ? 'scanned in' : s);
	const withTime = profilerSnapshotCountLabel({ files: new Array(95).fill({}), timing: { total_ms: 21320 } });
	assert.strictEqual(withTime, '95 files, scanned in 21.32 sec');
	const noTime = profilerSnapshotCountLabel({ files: new Array(3).fill({}) });
	assert.strictEqual(noTime, '3 files');
	const empty = profilerSnapshotCountLabel({ files: [], timing: {} });
	assert.strictEqual(empty, '0 files');
	delete global.t;
});

test('profilerRenderReport labels mismatches with custom names', () => {
	global.t = s => s;
	global.pysimCustomFiles = [];
	const html = profilerRenderReport([{
		path: 'MF/6F3A', name: 'EF.ADN', status: 'fail',
		checks: [
			{ label: 'content', expected: 'AABB', actual: 'CCDD', ok: false },
			{ label: 'fileSize', expected: 4, actual: 9, ok: false },
		],
	}], { expected: 'Master snap', actual: 'Check snap' });
	assert.ok(html.includes('Master snap'), html);
	assert.ok(html.includes('Check snap'), html);
	assert.ok(!html.includes('>expected<'), html);
	assert.ok(!html.includes('>actual<'), html);
	delete global.t;
	delete global.pysimCustomFiles;
});

test('profilerRenderReport keeps expected/actual without labels', () => {
	global.t = s => s;
	global.pysimCustomFiles = [];
	const html = profilerRenderReport([{
		path: 'MF/6F3A', status: 'fail',
		checks: [{ label: 'fileSize', expected: 4, actual: 9, ok: false }],
	}]);
	assert.ok(html.includes(' expected '), html);
	assert.ok(html.includes(' actual '), html);
	delete global.t;
	delete global.pysimCustomFiles;
});

test('fcpDiffHtml headers use custom labels', () => {
	global.t = s => s;
	const diff = fcpDiffHtml(FCP_TRANSPARENT, '62128002000A8202412183026F078A0105880110', { expected: 'Master', actual: 'Candidate' });
	assert.ok(diff.includes('>Master<'), diff);
	assert.ok(diff.includes('>Candidate<'), diff);
	delete global.t;
});

test('profilerLabelText builds default, verbatim and prefixed labels', () => {
	global.t = s => 't:' + s;
	assert.strictEqual(profilerLabelText(null, 'expected'), 't:expected');
	assert.strictEqual(profilerLabelText({ expected: 'A', actual: 'B' }, 'expected'), 'A');
	assert.strictEqual(profilerLabelText({ expected: 'A', actual: 'B' }, 'actual'), 'B');
	assert.strictEqual(profilerLabelText({ expected: 'A', actual: 'B', prefix: true }, 'actual'), 't:actual (B)');
	assert.strictEqual(profilerLabelText({ expected: '', prefix: true }, 'expected'), 't:expected');
	delete global.t;
});

test('profilerRenderReport prefixes names in expected/actual labels', () => {
	global.t = s => s;
	global.pysimCustomFiles = [];
	const html = profilerRenderReport([{
		path: 'MF/6F3A', status: 'fail',
		checks: [{ label: 'fileSize', expected: 4, actual: 9, ok: false }],
	}], { expected: 'My profile', actual: 'Snap X', prefix: true });
	assert.ok(html.includes('expected (My profile)'), html);
	assert.ok(html.includes('actual (Snap X)'), html);
	delete global.t;
	delete global.pysimCustomFiles;
});

test('fcpDiffHtml uses prefixed labels in headers and decode notes', () => {
	global.t = s => s;
	const diff = fcpDiffHtml(FCP_TRANSPARENT, '62128002000A8202412183026F078A0105880110', { expected: 'Prof', actual: 'Snap', prefix: true });
	assert.ok(diff.includes('expected (Prof)'), diff);
	assert.ok(diff.includes('actual (Snap)'), diff);
	const bad = fcpDiffHtml('not hex', FCP_TRANSPARENT, { expected: 'Prof', actual: 'Snap', prefix: true });
	assert.ok(bad.includes('expected (Prof)'), bad);
	delete global.t;
});

test('profilerCardIccid reads and decodes MF/2FE2, null otherwise', async () => {
	let body = null;
	global.pysimFetch = async (path, b) => { body = [path, b]; return { success: true, data: '98103254769810325476' }; };
	assert.strictEqual(await profilerCardIccid(), '89012345678901234567');
	assert.deepStrictEqual(body, ['/api/read', { path: 'MF/2FE2', mode: 'raw' }]);
	global.pysimFetch = async () => ({ success: false });
	assert.strictEqual(await profilerCardIccid(), null);
	global.pysimFetch = async () => { throw new Error('offline'); };
	assert.strictEqual(await profilerCardIccid(), null);
	delete global.pysimFetch;
});

test('profilerCheck titles with the card ICCID and passes prefixed labels', async () => {
	global.t = s => s;
	global.profiles = [{ name: 'MyProfile', rules: [] }];
	global.pysimFetch = async () => ({ success: true, data: '98103254769810325476' });
	let captured = null;
	global.profilerRunProfile = async (...args) => { captured = args; };
	await profilerCheck(0);
	assert.deepStrictEqual(captured[2], { kind: 'profile', from: 'MyProfile', to: '89012345678901234567' });
	assert.deepStrictEqual(captured[4], { expected: 'MyProfile', actual: '89012345678901234567', prefix: true });
	delete global.profiles; delete global.pysimFetch; delete global.profilerRunProfile; delete global.t;
});

test('profilerCheckSnapshot passes the snapshot name as the actual label', async () => {
	global.t = s => s;
	global.profiles = [{ name: 'Prof', rules: [] }];
	global.snapshots = [{ name: 'SnapX', files: [] }];
	global.document = { getElementById: () => ({ classList: { add() {} } }) };
	let captured = null;
	global.profilerRunProfile = async (...args) => { captured = args; };
	await profilerCheckSnapshot(0, 0);
	assert.deepStrictEqual(captured[2], { kind: 'profile', from: 'Prof', to: 'SnapX' });
	assert.deepStrictEqual(captured[4], { expected: 'Prof', actual: 'SnapX', prefix: true });
	delete global.profiles; delete global.snapshots; delete global.profilerRunProfile; delete global.t;
});

test('profilerResultsHeaderText builds profile and snapshot headers', () => {
	global.t = s => 't:' + s;
	assert.strictEqual(profilerResultsHeaderText({ kind: 'profile', from: 'Prof', to: '8901' }), 't:Profile verification results for: Prof \u2192 8901');
	assert.strictEqual(profilerResultsHeaderText({ kind: 'snapshot', from: 'Snap1', to: 'Snap2' }), 't:Snapshot comparison results: Snap1 \u2192 Snap2');
	assert.strictEqual(profilerResultsHeaderText({ kind: 'profile', from: 'Prof', to: null }), 't:Profile verification results for: Prof');
	assert.strictEqual(profilerResultsHeaderText(null), '');
	delete global.t;
});

test('profilerRenderResultsView writes the built header into the title', () => {
	global.t = s => s;
	profilerResults = [];
	profilerResultsHeader = { kind: 'profile', from: 'Prof', to: 'Snap' };
	const els = {};
	for (const id of ['profiler-summary', 'profiler-report', 'profiler-results-title']) els[id] = { innerHTML: '', textContent: '' };
	global.document = { getElementById: id => els[id] || null };
	profilerRenderResultsView();
	assert.strictEqual(els['profiler-results-title'].textContent, 'Profile verification results for: Prof \u2192 Snap');
	profilerResultsHeader = { kind: 'snapshot', from: 'A', to: 'B' };
	profilerRenderResultsView();
	assert.strictEqual(els['profiler-results-title'].textContent, 'Snapshot comparison results: A \u2192 B');
	profilerResults = null;
	profilerResultsHeader = null;
	delete global.t;
});

test('profilerBuildFileRuleFromSnapshot builds a rule with exact contents', () => {
	const f = { path: 'MF/7F10/6F3A', name: 'EF.ADN', fileType: 'transparent', fileSize: 4, recordLen: null, numRecords: null, fciHex: '620B', content: { kind: 'transparent', data: 'AABBCCDD' } };
	const rule = profilerBuildFileRuleFromSnapshot(f, new Set(), new Set(), 'type_size', new Set());
	assert.strictEqual(rule.path, 'MF/7F10/6F3A');
	assert.strictEqual(rule.name, 'EF.ADN');
	assert.strictEqual(rule.fileType, 'transparent');
	assert.strictEqual(rule.fileSize, 4);
	assert.strictEqual(rule.fciMode, 'type_size');
	assert.strictEqual(rule.fciHex, '620B');
	assert.deepStrictEqual(rule.content, { mode: 'exact', kind: 'transparent', expected: 'AABBCCDD' });
});

test('profilerBuildFileRuleFromSnapshot masks the first 4 bytes on request', () => {
	const f = { path: 'MF/6F07', name: 'EF.IMSI', fileType: 'transparent', fileSize: 9, content: { kind: 'transparent', data: '0891101234567890' } };
	assert.deepStrictEqual(profilerBuildFileRuleFromSnapshot(f, new Set(), new Set(), 'type', new Set(['6F07'])).content,
		{ mode: 'mask', kind: 'transparent', expected: '08911012????????' });
	assert.strictEqual(profilerBuildFileRuleFromSnapshot(f, new Set(), new Set(), 'type', new Set()).content.mode, 'exact');
});

test('profilerBuildFileRuleFromSnapshot honors the ignore list by FID and name', () => {
	const f = { path: 'MF/7F20/6F52', name: 'EF.KcGPRS', fileType: 'transparent', fileSize: 9, content: { kind: 'transparent', data: 'AABB' } };
	assert.strictEqual(profilerBuildFileRuleFromSnapshot(f, new Set(['6F52']), new Set(), 'type_size', new Set()).content, null);
	assert.strictEqual(profilerBuildFileRuleFromSnapshot(f, new Set(), new Set(['EF.KCGPRS']), 'type_size', new Set()).content, null);
});

test('profilerBuildFileRuleFromSnapshot keeps uncaptured and record contents', () => {
	const noContent = { path: 'MF/6F07', name: 'EF.IMSI', fileType: 'transparent', fileSize: 9, content: null };
	assert.strictEqual(profilerBuildFileRuleFromSnapshot(noContent, new Set(), new Set(), 'type_size', new Set()).content, null);
	const records = { path: 'MF/7F10/6F3A', name: 'EF.ADN', fileType: 'linear_fixed', fileSize: 60, recordLen: 30, numRecords: 2, content: { kind: 'record', records: [{ num: 1, data: 'AA' }, { num: 2, data: 'BB' }] } };
	const rule = profilerBuildFileRuleFromSnapshot(records, new Set(), new Set(), 'exact', new Set());
	assert.strictEqual(rule.fileSize, null);
	assert.strictEqual(rule.recordLen, 30);
	assert.strictEqual(rule.numRecords, 2);
	assert.deepStrictEqual(rule.content, { mode: 'exact', kind: 'record', records: [{ num: 1, data: 'AA' }, { num: 2, data: 'BB' }] });
});

test('profilerScanSnapshot walks snapshot files with progress', async () => {
	const snapshot = { files: [
		{ path: 'MF/6F07', name: 'EF.IMSI', fileType: 'transparent', content: null },
		{ path: 'MF/2FE2', name: 'EF.ICCID', fileType: 'transparent', content: { kind: 'transparent', data: '9807' } },
	] };
	const progress = [];
	const rules = (await profilerScanSnapshot(snapshot, new Set(), new Set(), 'type_size', new Set(), (d, tt, p) => progress.push([d, tt, p]))).rules;
	assert.strictEqual(rules.length, 2);
	assert.deepStrictEqual(rules.map(r => r.path), ['MF/6F07', 'MF/2FE2']);
	assert.deepStrictEqual(progress, [[0, 2, ''], [1, 2, 'MF/6F07'], [2, 2, 'MF/2FE2']]);
});

test('profilerSnapshotPickListHtml wires the chosen action per snapshot', () => {
	global.t = s => s;
	global.snapshots = [
		{ name: 'SnapA', iccid: '8901', created: '2026-01-01T00:00:00Z', files: [{}, {}] },
		{ name: 'SnapB', iccid: '', created: '2026-01-02T00:00:00Z', files: [] },
	];
	const html = profilerSnapshotPickListHtml(si => 'profilerScanFromSnapshot(' + si + ')');
	assert.ok(html.includes('onclick="profilerScanFromSnapshot(0)"'), html);
	assert.ok(html.includes('onclick="profilerScanFromSnapshot(1)"'), html);
	assert.ok(html.includes('SnapA'), html);
	assert.ok(html.includes('2 files'), html);
	delete global.snapshots;
	delete global.t;
});

test('profilerScanSetTarget labels the snapshot-sourced profile form', () => {
	global.t = s => s;
	const els = {};
	for (const id of ['profiler-scan-title', 'profiler-scan-name-label', 'profiler-scan-options']) {
		els[id] = { textContent: '', attrs: {}, classList: { set: new Set(), toggle(c, on) { if (on) this.set.add(c); else this.set.delete(c); }, contains(c) { return this.set.has(c); } }, setAttribute(k, v) { this.attrs[k] = v; } };
	}
	global.document = { getElementById: id => els[id] || null };
	profilerScanSetTarget('profile-snapshot');
	assert.strictEqual(els['profiler-scan-title'].textContent, 'Profile from snapshot');
	assert.strictEqual(els['profiler-scan-name-label'].textContent, 'Profile name');
	assert.ok(!els['profiler-scan-options'].classList.contains('hidden'));
	delete global.t;
});
