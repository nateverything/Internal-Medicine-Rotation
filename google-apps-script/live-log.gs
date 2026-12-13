/**
 * OPTIONAL: live logging of every answer into a Google Sheet.
 *
 * 1. Create a Google Sheet (any name). Extensions → Apps Script. Paste this file, Save.
 * 2. Deploy → New deployment → type “Web app”.
 *      Execute as: Me      Who has access: Anyone
 *    Authorise, then copy the Web app URL (ends in /exec).
 * 3. In content.xlsx → Settings sheet → LogEndpoint, paste that URL. Upload content.xlsx to your repo.
 *
 * Every MCQ answer then appears as a row in the “Attempts” tab within seconds, and every
 * finished history-taking practice in “HistoryScores”. Columns match the workbook, so you can
 * copy rows straight into content.xlsx if you want.
 *
 * Note: “Anyone” means anyone who knows the URL could add rows. Keep the URL private
 * (a public GitHub repo will expose it inside content.xlsx).
 */
function doPost(e) {
  var p = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (p.type === "attempt") {
    var sh = sheet_(ss, "Attempts", ["AttemptID", "Timestamp", "SessionID", "SystemID", "Set", "QuestionID", "Topic", "Chosen", "CorrectAnswer", "Result", "Retry", "Question", "ChosenText", "CorrectText"]);
    var a = p.attempt;
    sh.appendRow([a.id, a.ts, a.sid, a.sys, a.set, a.qid, a.topic, a.chosen, a.correct, a.result, a.retry, p.question, p.chosenText, p.correctText]);
  } else if (p.type === "history") {
    var hs = sheet_(ss, "HistoryScores", ["RecordID", "Timestamp", "SystemID", "Patient", "Score", "Total", "Percent", "Missed"]);
    var r = p.record;
    hs.appendRow([r.id, r.ts, r.sys, r.patient, r.score, r.total, r.total ? r.score / r.total : 0, r.missed]);
  }
  return ContentService.createTextOutput("ok");
}

function sheet_(ss, name, headers) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sh.getLastRow() === 0) { sh.appendRow(headers); sh.setFrozenRows(1); }
  return sh;
}
