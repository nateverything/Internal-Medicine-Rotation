# IM Rotation Study App

A study website for the Internal Medicine rotation. **All content lives in `content.xlsx`.**
The website (`index.html`) reads the workbook when it loads, so to change the site you
edit the workbook. There is no HTML to regenerate and no build step.

```
index.html                  the app (never needs editing)
content.xlsx                ALL content + your progress log  ← the file you edit
vendor/exceljs.min.js       Excel reader/writer (MIT licence, bundled so the site has no outside dependencies)
sw.js                       offline support
netlify.toml                Netlify settings (no build step)
google-apps-script/         optional live logging to a Google Sheet
```

## 1. Put it online (one-time, free)

1. Create a GitHub account → **New repository** (e.g. `im-study`). Private is fine for Netlify.
2. **Add file → Upload files** → drag in everything in this folder (keep the `vendor` folder) → **Commit**.
3. Go to [netlify.com](https://www.netlify.com) → sign in with GitHub → **Add new site → Import an existing project → GitHub** → pick the repo.
   Leave *Build command* empty and *Publish directory* as `.` → **Deploy**.
4. You get a URL like `https://im-study.netlify.app`. Open it on your laptop and phone.
   (On a phone: browser menu → *Add to Home screen*.)

Netlify redeploys automatically every time the repo changes, usually within a minute.
GitHub Pages also works: *Settings → Pages → Deploy from branch → main / root*.

## 2. Update content

1. Open `content.xlsx` in Excel (or Google Sheets / Numbers, then save as .xlsx).
2. Edit or add rows. Pink tabs are content and grey tabs are progress. The **README** sheet explains every column.
3. Upload the file to the repo with the same name, `content.xlsx` (GitHub → *Add file → Upload files* → Commit).
4. Reload the site.

**Rules**
- Every row needs a `SystemID` that exists on the **Systems** sheet (dropdowns help).
- IDs (`QuestionID`, `StepID`, `TopicID`…) must be unique and **should never change**,
  because your logged answers and ticks are linked to them. Give new rows new IDs.
- To retire a question without losing its history, set **Active = No** instead of deleting it.
- To add a new body system, add a row to **Systems**, then rows with that SystemID on the other sheets.

## 3. Question bank and rotation

- Add as many MCQs as you like to the **MCQs** sheet (`Set` = Practice → tab B, Final → tab D).
- Each session shows `PracticeQuestionsPerSession` (default 20) and `FinalQuestionsPerSession` (default 10) from **Settings**.
- Questions are drawn **least-seen first**, so the whole bank rotates before anything repeats. Answer options are shuffled each session (`ShuffleOptions`).
- **↻ New session** clears the current answers and draws a fresh set. Everything you already answered stays in your log.
- **🎯 Weak-topics session** draws the questions and topics you get wrong most often.

## 4. Logging and the report

- Every answer, right or wrong, is logged with a timestamp, session ID, question ID, topic, your choice and the correct answer. Retries are flagged and left out of the statistics.
- **📊 Report** in the sidebar shows accuracy by system, weakest topics, most-missed questions, recent sessions and history-taking scores.
- **⤓ Download workbook** saves `content.xlsx` with all of this inside:
  - `Attempts`: every answer.
  - `Report_ByTopic` / `Report_BySystem`: live Excel formulas (COUNTIFS) over `Attempts`.
  - `ErrorNotebook`, `HistoryScores`, `MyProgress` (ticks, notes, case answers).
  - Any content edits you made on the site (✎ Edit mode, + Add MCQ, findings table…).
- **Keep one source of truth:** upload that downloaded file to the repo as `content.xlsx`.
  Every device then merges the log back in when it loads the site (`MergeProgressFromWorkbook = Yes`),
  so your history follows you. Nothing is ever deleted by a merge.
- If your repo is **public**, your log is public too. Make the repo private, or set
  `MergeProgressFromWorkbook = No` and keep your downloaded copy elsewhere.
- **⤒ Open workbook** loads any `content.xlsx` by hand (handy offline, or to test edits before uploading).
  It also accepts the `.json` backup from the old single-file app, so you can bring your notes across.

### Why the site can't write to the Excel file in GitHub by itself

A static site (Netlify/GitHub Pages) has no server, and letting a web page write to your
repository would mean putting your GitHub password/token inside the page. So answers are stored
in the browser and saved into the workbook when you click **Download workbook**.

### Optional: live logging to a Google Sheet

If you want every answer to appear in a spreadsheet straight away, with no download step,
follow the instructions at the top of `google-apps-script/live-log.gs` (about 3 minutes)
and paste the URL into **Settings → LogEndpoint**.

## 5. Testing on your computer

Browsers block web pages from reading files directly from your disk, so double-clicking
`index.html` shows a "choose your workbook" screen (which works too). To test exactly as
online, run a tiny local server in this folder:

```
python -m http.server 8000
```

then open <http://localhost:8000>.

## Notes
- Data is saved per browser and per site address. Use Download/Open workbook to move between devices
  (or just upload to the repo as above).
- Medical content follows Macleod's Clinical Examination and your project notes; some answers cite UK
  guidelines (NICE/BTS/JBDS). Local protocols take priority.
