/**
 * Record board for "Save the Sick Earth" (GitHub version).
 * Paste this whole file into a Google Sheet's Apps Script editor (Extensions > Apps Script),
 * then Deploy > New deployment > Web app, "Execute as: Me", "Who has access: Anyone".
 * Copy the web-app address that ends in /exec into SHEET_URL in index.html.
 */
const SHEET_NAME = 'scores';
const MAX_SCORE = 9999;

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) { sh = ss.insertSheet(SHEET_NAME); sh.appendRow(['at', 'name', 'score', 'mode', 'stage']); }
  return sh;
}

// The ten best records for solo and the ten best for dual.
function list_() {
  const rows = sheet_().getDataRange().getValues().slice(1)
    .map(r => ({ at: +new Date(r[0]), name: String(r[1]), score: Number(r[2]), mode: String(r[3]), stage: Number(r[4]) }))
    .filter(r => r.name && isFinite(r.score));
  const top = m => rows.filter(r => r.mode === m).sort((a, b) => b.score - a.score || a.at - b.at).slice(0, 10);
  return top('solo').concat(top('dual'));
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return out_({ ok: true, list: list_() });
}

function doPost(e) {
  try {
    const b = JSON.parse(e.postData.contents);
    // Nickname: at most 10 characters, no control characters or angle brackets,
    // and nothing at the start that a spreadsheet would read as a formula.
    const name = String(b.name || '').replace(/[\u0000-\u001f<>]/g, '').replace(/^[=+\-@\s]+/, '').trim().slice(0, 10);
    const score = Math.round(Number(b.score));
    const mode = b.mode === 'dual' ? 'dual' : 'solo';
    const stage = Math.max(1, Math.min(6, Math.round(Number(b.stage)) || 1));
    if (!name || !isFinite(score) || score < 0 || score > MAX_SCORE) return out_({ ok: false });
    const lock = LockService.getScriptLock();
    lock.waitLock(5000);
    try { sheet_().appendRow([new Date(), name, score, mode, stage]); } finally { lock.releaseLock(); }
    return out_({ ok: true, list: list_() });
  } catch (err) {
    return out_({ ok: false });
  }
}
