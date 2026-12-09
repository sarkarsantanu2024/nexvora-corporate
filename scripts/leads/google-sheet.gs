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


var LEAD_HEAD = ["Time", "Name", "WhatsApp", "Sample seen", "Page", "Language", "Came from"];
var LEAD_WIDTHS = [160, 150, 150, 260, 220, 90, 140];
var ENQ_HEAD = ["Time", "Ref", "Name", "Mobile", "Email", "Category", "Service", "Requirement", "Budget", "Needed by", "Contact by", "Status", "Quote / notes"];
var ENQ_WIDTHS = [160, 100, 150, 150, 190, 230, 230, 360, 130, 110, 110, 130, 260];
var LEADS_TAB = "Demo leads";
var REQUESTS_TAB = "Service requests";
var STYLE_VERSION = "2";
var STATUSES = ["New", "Called", "Quoted", "Paid", "In progress", "Delivered", "Not interested"];

function doPost(e) {
  var d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out({ ok: false }); }
  if (d.token !== TOKEN) return out({ ok: false });
  setup();
  if (d.kind === "enquiry") return enquiry(d);
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) { sh.appendRow(LEAD_HEAD); styleLeads(sh); }
  sh.appendRow([new Date(), t(d.name), waLink(d.phone), t(d.demo), t(d.page), t(d.lang), t(d.from)]);
  if (NOTIFY_EMAIL) {
    MailApp.sendEmail(NOTIFY_EMAIL, "New lead: " + d.name + " " + d.phone,
      d.name + "\n" + d.phone + "\nhttps://wa.me/" + digits(d.phone) + "\n\nSample: " + d.demo + "\nPage: " + d.page);
  }
  return out({ ok: true });
}

/**
 * Service requests from /business-solutions go to their own tab, "Service
 * requests", made the first time one arrives. Status starts as "New": pick another from
 * the dropdown as you work through them.
 */
function enquiry(d) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(REQUESTS_TAB) || ss.insertSheet(REQUESTS_TAB);
  if (sh.getLastRow() === 0) { sh.appendRow(ENQ_HEAD); styleEnquiries(sh); }
  sh.appendRow([new Date(), t(d.ref), t(d.name), waLink(d.phone), t(d.email), t(d.category), t(d.service), t(d.details),
    t(d.budget), t(d.needBy), t(d.contactBy), "New", ""]);
  if (NOTIFY_EMAIL) {
    MailApp.sendEmail(NOTIFY_EMAIL, "New enquiry " + d.ref + ": " + d.name + " (" + (d.service || d.category) + ")",
      d.name + "\n" + d.phone + "\nhttps://wa.me/" + digits(d.phone) +
      (d.email ? "\n" + d.email : "") +
      "\n\nCategory: " + d.category + "\nService: " + (d.service || "-") +
      "\nBudget: " + (d.budget || "-") + "\nNeeded by: " + (d.needBy || "-") + "\nContact by: " + d.contactBy +
      "\n\n" + d.details);
  }
  return out({ ok: true });
}

/** Runs by itself every time the sheet is opened. */
function onOpen() {
  setup();
}

/**
 * Gives the tabs clear names, and redoes the look once whenever STYLE_VERSION
 * changes, so a new design applies without pressing Run.
 */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var leads = ss.getSheets()[0];
  if (leads.getName() === "Sheet1") leads.setName(LEADS_TAB);
  var old = ss.getSheetByName("Enquiries");
  if (old && !ss.getSheetByName(REQUESTS_TAB)) old.setName(REQUESTS_TAB);
  var props = PropertiesService.getDocumentProperties();
  if (props.getProperty("styleVersion") !== STYLE_VERSION) {
    formatSheets();
    props.setProperty("styleVersion", STYLE_VERSION);
  }
}

/** To redo the look by hand: pick formatSheets in the toolbar and press Run. */
function formatSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var leads = ss.getSheets()[0];
  if (leads.getLastRow() > 0) styleLeads(leads);
  var req = ss.getSheetByName(REQUESTS_TAB);
  if (req && req.getLastRow() > 0) styleEnquiries(req);
}

function styleLeads(sh) { style(sh, LEAD_WIDTHS); }

function styleEnquiries(sh) {
  style(sh, ENQ_WIDTHS);
  var status = sh.getRange("L2:L");
  status.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build());
  var colour = { "New": "#fde68a", "Called": "#bfdbfe", "Quoted": "#ddd6fe", "Paid": "#bbf7d0",
    "In progress": "#a5f3fc", "Delivered": "#86efac", "Not interested": "#e5e7eb" };
  sh.setConditionalFormatRules(STATUSES.map(function (s) {
    return SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(s).setBackground(colour[s]).setRanges([status]).build();
  }));
}

/** Dark header that stays on top, readable widths, wrapped text, light stripes. */
function style(sh, widths) {
  var n = widths.length;
  sh.getBandings().forEach(function (b) { b.remove(); });
  sh.getRange(1, 1, 1, sh.getMaxColumns()).setBackground(null);
  sh.getRange(1, 1, 1, n).setFontWeight("bold").setFontColor("#ffffff").setBackground("#0b1020").setVerticalAlignment("middle");
  sh.setFrozenRows(1);
  sh.setRowHeight(1, 34);
  for (var i = 0; i < n; i++) sh.setColumnWidth(i + 1, widths[i]);
  var body = sh.getRange(2, 1, sh.getMaxRows() - 1, n);
  body.setVerticalAlignment("top").setWrap(true).setFontSize(10);
  sh.getRange("A2:A").setNumberFormat("dd mmm yyyy, h:mm am/pm");
  body.applyRowBanding(SpreadsheetApp.BandingTheme.LIGHT_GREY, false, false);
}

/** The number as a link: tap it in the sheet and WhatsApp opens that chat. */
function waLink(phone) {
  var p = String(phone || "");
  if (!digits(p)) return t(p);
  return '=HYPERLINK("https://wa.me/' + digits(p) + '","' + p.replace(/"/g, "") + '")';
}

function digits(p) { return String(p || "").replace(/\D/g, ""); }

/** Text typed by visitors is stored as plain text, never run as a formula. */
function t(v) {
  var s = v == null ? "" : String(v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
