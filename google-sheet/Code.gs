/**
 * IZEM — réception des commandes du site izem.store
 * ---------------------------------------------------
 * Ce script est lié à une feuille Google (Extensions > Apps Script).
 * Il reçoit les commandes envoyées par le site et les ajoute dans l’onglet
 * « Commandes », puis (optionnellement) envoie un e-mail de notification.
 *
 * Déploiement : voir google-sheet/README.md
 */

var CONFIG = {
  sheetName: 'Commandes',
  notifyEmail: 'myizemking@gmail.com', // laissez '' pour désactiver l’e-mail
  timezone: 'Africa/Casablanca'
};

var HEADERS = [
  'Reçue le', 'Heure', 'Nom', 'Téléphone', 'Ville', 'Profil',
  'Format', 'Quantité', 'Poids (kg)', 'Message', 'Langue',
  'Page', 'Référence', 'Statut'
];

var STATUSES = ['Nouvelle', 'Confirmée', 'Livrée', 'Annulée'];

var PROFILES = {
  particulier: 'Particulier',
  cafe: 'Café / lounge chicha',
  revendeur: 'Revendeur / grossiste'
};

function doGet() {
  return output_({ ok: true, service: 'izem-orders', time: new Date().toISOString() });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
  } catch (err) {
    return output_({ ok: false, error: 'busy' });
  }

  try {
    var data = parse_(e);

    // Piège anti-robot + garde-fou de rapidité.
    if (data.website) return output_({ ok: true, skipped: 'honeypot' });
    if (Number(data.elapsed || 0) > 0 && Number(data.elapsed) < 800) {
      return output_({ ok: true, skipped: 'too_fast' });
    }

    var name = clean_(data.name, 80);
    var phone = clean_(data.phone, 30);
    var city = clean_(data.city, 60);
    var digits = phone.replace(/\D/g, '');

    if (!name || !city || digits.length < 8) {
      return output_({ ok: false, error: 'missing_fields' });
    }

    var qty = Math.min(99, Math.max(1, parseInt(data.qty, 10) || 1));
    var format = clean_(data.format, 20) || '120';
    if (/^\d+$/.test(format)) format += ' briquettes';
    var profileKey = clean_(data.profile, 20);
    var profile = PROFILES[profileKey] || clean_(data.profile, 60);
    var message = clean_(data.message, 900);
    var lang = data.lang === 'ar' ? 'ar' : 'fr';
    var page = clean_(data.page, 300);
    var ref = clean_(data.ref, 40);

    var sh = getSheet_();
    var now = new Date();
    var row = sh.getLastRow() + 1;

    sh.getRange(row, 1, 1, HEADERS.length).setValues([[
      Utilities.formatDate(now, CONFIG.timezone, 'dd/MM/yyyy'),
      Utilities.formatDate(now, CONFIG.timezone, 'HH:mm'),
      name,
      phone,
      city,
      profile,
      format,
      qty,
      qty,
      message,
      lang,
      page,
      ref,
      'Nouvelle'
    ]]);
    sh.getRange(row, 4).setNumberFormat('@');

    notify_(name, phone, city, profile, format, qty, message, ref);
    return output_({ ok: true, ref: ref });
  } catch (err) {
    return output_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (ignore) {}
  }
}

/* ------------------------------------------------------------------ */

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(CONFIG.sheetName);

  if (!sh) {
    sh = ss.insertSheet(CONFIG.sheetName);
    if (ss.getSheets().length > 1 && ss.getSheetByName('Sheet1')) {
      // ne supprime pas l’onglet par défaut s’il contient déjà des données
    }
  }

  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    var head = sh.getRange(1, 1, 1, HEADERS.length);
    head.setFontWeight('bold')
        .setBackground('#111111')
        .setFontColor('#e9b949')
        .setVerticalAlignment('middle');
    sh.setFrozenRows(1);
    sh.setRowHeight(1, 32);
    sh.setColumnWidths(1, HEADERS.length, 120);
    sh.setColumnWidth(3, 170);
    sh.setColumnWidth(4, 150);
    sh.setColumnWidth(5, 140);
    sh.setColumnWidth(10, 280);
    sh.setColumnWidth(13, 150);

    // Téléphone en texte (garde le 0 initial).
    sh.getRange('D2:D2000').setNumberFormat('@');

    // Menu déroulant sur le statut.
    var rule = SpreadsheetApp.newDataValidation()
      .requireValueInList(STATUSES, true)
      .setAllowInvalid(false)
      .build();
    sh.getRange('N2:N2000').setDataValidation(rule);
  }

  return sh;
}

function notify_(name, phone, city, profile, format, qty, message, ref) {
  if (!CONFIG.notifyEmail) return;
  try {
    var lines = [
      'Nouvelle commande sur izem.store',
      '',
      'Nom : ' + name,
      'Téléphone : ' + phone,
      'Ville : ' + city,
      'Profil : ' + profile,
      'Format : ' + format + ' briquettes',
      'Quantité : ' + qty + ' boîte(s) — ' + qty + ' kg',
      message ? 'Message : ' + message : 'Message : —',
      '',
      'Référence : ' + ref,
      'Elle est enregistrée dans la feuille « ' + CONFIG.sheetName + ' ».'
    ];
    MailApp.sendEmail({
      to: CONFIG.notifyEmail,
      subject: 'Izem — commande de ' + name + ' (' + city + ')',
      body: lines.join('\n')
    });
  } catch (err) {
    // L’échec d’envoi d’e-mail ne doit pas annuler la commande.
  }
}

function parse_(e) {
  var raw = (e && e.postData && e.postData.contents) || '';
  if (!raw) return {};

  try { return JSON.parse(raw); } catch (err) {}

  var out = {};
  raw.split('&').forEach(function (pair) {
    var i = pair.indexOf('=');
    if (i > 0) {
      var k = decodeURIComponent(pair.slice(0, i));
      var v = decodeURIComponent(pair.slice(i + 1).replace(/\+/g, ' '));
      out[k] = v;
    }
  });
  return out;
}

function clean_(value, max) {
  return String(value == null ? '' : value)
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

function output_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Utilitaire : à lancer une fois depuis l’éditeur (Exécuter > setup)
 * pour créer/format la feuille sans attendre une commande.
 */
function setup() {
  getSheet_();
}
