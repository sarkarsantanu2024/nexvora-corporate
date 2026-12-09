/**
 * Nexvora demo leads -> Google Sheet.
 *
 * Setup (once):
 * 1. Make a new Google Sheet, e.g. "Nexvora demo leads".
 * 2. Extensions > Apps Script. Delete what is there, paste this whole file.
 * 3. Change TOKEN below to your own long random word (letters and numbers).
 * 4. Deploy > New deployment > type "Web app".
 *    Execute as: Me.  Who has access: Anyone.  Deploy, allow access.
 * 5. Copy the Web app URL (ends in /exec).
 * 6. In Vercel > nexvora-corporate > Settings > Environment Variables add:
 *      LEADS_SHEET_URL = that URL
 *      LEADS_TOKEN     = the same TOKEN as below
 *    then redeploy.
 *
 * The website's /api/lead route posts here; visitors never see this URL.
 */
var TOKEN = "change-me-to-a-long-random-word";
var NOTIFY_EMAIL = ""; // put your email here to get an email for each lead, or leave empty

function doPost(e) {
  var d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out({ ok: false }); }
  if (d.token !== TOKEN) return out({ ok: false });
  if (d.kind === "enquiry") return enquiry(d);
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) sh.appendRow(["Time", "Name", "WhatsApp", "Sample seen", "Page", "Language", "Came from"]);
  var row = [new Date(), d.name, "'" + d.phone, d.demo, d.page, d.lang, d.from];
  sh.appendRow(row);
  if (NOTIFY_EMAIL) {
    MailApp.sendEmail(NOTIFY_EMAIL, "New lead: " + d.name + " " + d.phone,
      d.name + "\n" + d.phone + "\nhttps://wa.me/" + String(d.phone).replace(/\D/g, "") + "\n\nSample: " + d.demo + "\nPage: " + d.page);
  }
  return out({ ok: true });
}

/**
 * Service requests from /business-solutions go to their own tab, "Enquiries",
 * made the first time one arrives. Status starts as "New": change it by hand
 * (Quoted, Paid, In progress, Delivered, Declined) as you work through them.
 * Custom requirements are quoted on WhatsApp before any payment.
 */
function enquiry(d) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName("Enquiries") || ss.insertSheet("Enquiries");
  if (sh.getLastRow() === 0) {
    sh.appendRow(["Time", "Ref", "Name", "Mobile", "Email", "Category", "Service", "Requirement", "Budget", "Needed by", "Contact by", "Status", "Quote / notes"]);
  }
  sh.appendRow([new Date(), d.ref, d.name, "'" + d.phone, d.email, d.category, d.service, d.details, d.budget, d.needBy, d.contactBy, "New", ""]);
  if (NOTIFY_EMAIL) {
    MailApp.sendEmail(NOTIFY_EMAIL, "New enquiry " + d.ref + ": " + d.name + " (" + (d.service || d.category) + ")",
      d.name + "\n" + d.phone + "\nhttps://wa.me/" + String(d.phone).replace(/\D/g, "") +
      (d.email ? "\n" + d.email : "") +
      "\n\nCategory: " + d.category + "\nService: " + (d.service || "-") +
      "\nBudget: " + (d.budget || "-") + "\nNeeded by: " + (d.needBy || "-") + "\nContact by: " + d.contactBy +
      "\n\n" + d.details);
  }
  return out({ ok: true });
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
