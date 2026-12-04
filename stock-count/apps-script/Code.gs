// Google Apps Script web app: receives counts from the Stock Count app and appends them to a Google Sheet.
// Setup (one time, ~3 min, signed in as the owner of the Sheet): see README.md.
var SYNC_KEY = 'CHANGE-ME';          // must match SYNC_KEY in config.js
function doPost(e) {
  try {
    var b = JSON.parse(e.postData.contents);
    if (b.key !== SYNC_KEY) return out({ok:false,error:'key'});
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName('Counts') || ss.insertSheet('Counts');
    if (sh.getLastRow() === 0) sh.appendRow(['id','time','name','barcode','mode','unit','entered','before','after','device']);
    var seen = {}; if (sh.getLastRow() > 1) sh.getRange(2,1,sh.getLastRow()-1,1).getValues().forEach(function(r){seen[r[0]]=1});
    (b.events||[]).forEach(function(v){ if(seen[v.id])return; sh.appendRow([v.id,new Date(v.ts),v.name,"'"+v.code,v.how,v.unit,v.qty,v.before,v.after,b.device]); });
    var lt = ss.getSheetByName('Check later') || ss.insertSheet('Check later');
    if (lt.getLastRow() === 0) lt.appendRow(['id','time','barcode','device']);
    (b.later||[]).forEach(function(v){ lt.appendRow([v.id,new Date(v.ts),"'"+v.code,b.device]); });
    return out({ok:true,n:(b.events||[]).length});
  } catch (err) { return out({ok:false,error:String(err)}); }
}
function doGet(){ return out({ok:true,app:'stock-count'}); }
function out(o){ return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
