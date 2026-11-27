/**
 * MY INNOVATION PROJECT - Backend (Google Apps Script)
 * STEM Trainer: Rizwan Ali | https://khanriyazi.in
 * Setup: Extensions > Apps Script in a NEW Google Sheet, paste this file,
 * Deploy > New deployment > Web app > Execute as: Me, Access: Anyone.
 * Copy the /exec URL into index.html (APPS_SCRIPT_URL).
 */
var SHEET = 'Projects';
// Your GitHub Pages portal link (shown when someone opens the /exec link in a browser)
var PORTAL_URL = 'https://YOUR-USERNAME.github.io/YOUR-REPO/';
var STAGES = ['Idea','Design','Prototype','Testing','Improvement','School Exhibition','Block/District Level','State Level','National Level'];
var HEAD = ['Project ID','Timestamp','Student Name','Class','School','Project Date','Problem','Where','Who Affected',
  'Idea','Better Than Others','Project Name','How It Works','Materials','Design Notes','First Prototype','Help Needed',
  'Test Plan','Test Result','Improvement','Similar Idea (Team)','Team Members','My Contribution',
  'Who Will Benefit','Future Dream','Product/Business Possible','Domain','SDG','NEP Skills','Self Stage',
  'Official Stage','Teacher Feedback','Achievement (verified)','Last Updated'];

function sh_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var s = ss.getSheetByName(SHEET);
  if (!s) {
    s = ss.insertSheet(SHEET);
    s.appendRow(HEAD);
    s.setFrozenRows(1);
    s.getRange(1,1,1,HEAD.length).setFontWeight('bold').setBackground('#2457a7').setFontColor('#fff');
    // Teacher-controlled "Official Stage" dropdown (column 31)
    s.getRange(2,31,1000,1).setDataValidation(
      SpreadsheetApp.newDataValidation().requireValueInList(STAGES, true).build());
  }
  return s;
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function clean_(v, n) {
  v = String(v == null ? '' : v).slice(0, n || 1500).trim();
  if (/^[=+\-@]/.test(v)) v = "'" + v; // block spreadsheet formula injection
  return v;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var d = JSON.parse(e.postData.contents);
    if (d.website) return out_({ok:true}); // honeypot: bots fill this
    if (!clean_(d.name,80) || !clean_(d.problem) || !clean_(d.idea)) {
      return out_({ok:false, error:'Name, problem and idea are required.'});
    }
    var s = sh_();
    // Random suffix makes IDs hard to guess (student names are shown on tracking)
    var rnd = Math.random().toString(36).slice(2, 6).toUpperCase();
    var id = 'INN-' + new Date().getFullYear() + '-' + ('0000' + Math.max(1, s.getLastRow())).slice(-4) + '-' + rnd;
    var f = ['name','cls','school','date','problem','where','affected','idea','better','pname','how','materials',
      'design','prototype','help','testplan','testresult','improve','similar','team','contribution','benefit',
      'dream','business','domain','sdg','nep','stage'];
    var row = [id, new Date()];
    f.forEach(function (k) { row.push(clean_(d[k], k === 'name' ? 80 : 1500)); });
    row.push('Idea', '', clean_(d.achievement), new Date()); // Official Stage, Teacher Feedback, Achievement, Updated
    s.appendRow(row);
    return out_({ok:true, id:id});
  } catch (err) {
    return out_({ok:false, error:'Server error. Please try again.'});
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

// GET ?id=INN-...  -> limited public tracking info (JSON)
// GET ?action=ping -> JSON health check
// GET (no params)  -> friendly page that links to the portal
function doGet(e) {
  var p = (e && e.parameter) || {};
  var id = clean_(p.id, 40);
  if (id) {
    var s = sh_(), v = s.getDataRange().getValues();
    for (var i = 1; i < v.length; i++) {
      if (v[i][0] === id) {
        return out_({ok:true, id:id, name:v[i][2], project:v[i][11], stage:v[i][30] || 'Idea',
          feedback:v[i][31], updated:v[i][33], stages:STAGES});
      }
    }
    return out_({ok:false, error:'ID not found'});
  }
  if (p.action === 'ping') return out_({ok:true, service:'My Innovation Project', stages:STAGES});
  var html = '<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<body style="font-family:Arial;max-width:560px;margin:40px auto;padding:0 16px;color:#202124">' +
    '<h2 style="color:#0b2a5b">Student Innovation Project Portal</h2>' +
    '<p>This link is the secure data service (backend). Students should use the portal page:</p>' +
    '<p><a target="_top" href="' + PORTAL_URL + '" style="background:#1a73e8;color:#fff;padding:10px 20px;border-radius:4px;text-decoration:none">Open Portal</a></p>' +
    '<p style="color:#5f6368;font-size:13px">Mentor: Rizwan Ali · khanriyazi.in</p></body>';
  return HtmlService.createHtmlOutput(html).setTitle('Student Innovation Portal');
}

// Run once manually (Run > setup) to create the sheet and authorize access
function setup() { sh_(); }

// Teacher: auto-stamp Last Updated when Official Stage / Feedback is edited
function onEdit(e) {
  var r = e.range, s = r.getSheet();
  if (s.getName() === SHEET && r.getRow() > 1 && (r.getColumn() === 31 || r.getColumn() === 32)) {
    s.getRange(r.getRow(), 34).setValue(new Date());
  }
}
