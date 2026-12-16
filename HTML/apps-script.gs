// Bowl Kampoeng - penerima form Kontak & Testimoni
// Script mandiri (script.google.com), terhubung ke Sheet lewat ID

var TABS = {
  'Kontak':    ['Waktu', 'Nama', 'Kontak', 'Subjek', 'Pesan'],
  'Testimoni': ['Waktu', 'Nama', 'Penilaian', 'Komentar']
};

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var p = e.parameter || {};
    var tab = p._tab;
    if (!TABS[tab]) return out({ok: false, error: 'tab tidak dikenal'});
    if (p._hp) return out({ok: true}); // honeypot: abaikan bot

    var ss = SpreadsheetApp.openById('1ShtX8upF4PVtZaCoxUeI6AC7eEZpLPxGESsC2UFlryM');
    var sh = ss.getSheetByName(tab);
    if (!sh) {
      sh = ss.insertSheet(tab);
      sh.appendRow(TABS[tab]);
      sh.getRange(1, 1, 1, TABS[tab].length).setFontWeight('bold');
      sh.setFrozenRows(1);
    }
    var row = TABS[tab].map(function (h) {
      return h === 'Waktu'
        ? Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd HH:mm:ss')
        : clean(p[h]);
    });
    sh.appendRow(row);
    return out({ok: true});
  } catch (err) {
    return out({ok: false, error: String(err)});
  } finally {
    lock.releaseLock();
  }
}

// cegah rumus berbahaya (=, +, -, @) dan batasi panjang
function clean(v) {
  v = String(v == null ? '' : v).slice(0, 2000);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
