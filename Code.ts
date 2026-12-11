// Google Apps Script for Danushka & Nirmi's wedding invitation.
// Writes RSVP + wish submissions into the Google Sheet below.
// Deploy: Extensions > Apps Script > paste this > Deploy > New deployment >
//         Type: Web app, Execute as: Me, Who has access: Anyone.

const SPREADSHEET_ID = "1HrZvjhVCs_hwLI1R2txDNpJWqW0SLWrR0YMu2X1FjBA";

const SHEETS = {
  rsvp: { name: "RSVP", headers: ["Timestamp", "Name", "Guests", "Attending", "Wish", "Liquor"] },
  wish: { name: "Wishes", headers: ["Timestamp", "Name", "Wish"] },
};

function doPost(e) {
  return handleRequest(e);
}

function doGet(e) {
  return handleRequest(e);
}

function getSheet(ss, cfg) {
  let sheet = ss.getSheetByName(cfg.name);
  if (!sheet) sheet = ss.insertSheet(cfg.name);
  const first = sheet.getRange(1, 1, 1, cfg.headers.length).getValues()[0];
  if (first.join("|") !== cfg.headers.join("|")) {
    sheet.getRange(1, 1, 1, cfg.headers.length).setValues([cfg.headers]).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function handleRequest(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);
  try {
    const p = (e && e.parameter) || {};
    const formName = p.formName;
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const now = new Date();
    const name = String(p.Name || "").trim();
    const wish = String(p.Wish || "").trim();

    if (formName === "rsvp") {
      const guests = Math.max(0, parseInt(String(p.Guests || "1"), 10) || 0);
      const attending = guests === 0 ? "No" : "Yes";
      const liquor = guests === 0 ? "" : String(p.Liquor || "No");
      getSheet(ss, SHEETS.rsvp).appendRow([now, name, guests, attending, wish, liquor]);
      // Also copy any wish into the Wishes sheet
      if (wish) getSheet(ss, SHEETS.wish).appendRow([now, name, wish]);
    } else if (formName === "wish") {
      if (!wish) return json({ result: "error", error: "Empty wish" });
      getSheet(ss, SHEETS.wish).appendRow([now, name, wish]);
    } else {
      return json({ result: "error", error: "Invalid formName" });
    }
    return json({ result: "success" });
  } catch (err) {
    return json({ result: "error", error: err.message });
  } finally {
    lock.releaseLock();
  }
}
