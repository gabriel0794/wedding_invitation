/**
 * Wedding invitation backend for the SPECIAL GUEST and GUEST lists.
 *
 * This project is intended to be pasted into a Google Apps Script project
 * attached to the special-guest spreadsheet, or deployed as a standalone
 * Apps Script project using the spreadsheet ID below.
 */

const CONFIG = Object.freeze({
  spreadsheetId: '1mV4yBuQfrYz2m2j7LjSNeuvpi9BVauQDWfm0sihg69w',
  // Both guest lists are tabs in the same spreadsheet.
  specialGuestSheetName: 'Sheet1',
  guestSheetName: 'Guests',
  headerRow: 1,
  // Change this to false if you later want the public API to return guest data.
  allowGuestListEndpoint: false,
});

const HEADERS = [
  'Guest Name',
  'RSVP Status',
  'Party Size',
  'Message',
  'Submitted At',
];

const STATUS_COLORS = Object.freeze({
  approved: '#b7e1cd', // light green
  pending: '#f4cccc', // light red
});

/**
 * Run this once from the Apps Script editor before adding names.
 * It creates the dedicated tab and preserves any existing values.
 */
function setupSpecialGuestSheet() {
  return setupGuestSheet_(CONFIG.specialGuestSheetName);
}

/** Run this once to add the RSVP columns to the regular Guests tab. */
function setupGuestSheet() {
  return setupGuestSheet_(CONFIG.guestSheetName);
}

function setupGuestSheet_(sheetName) {
  const spreadsheet = getSpreadsheet_();
  let sheet = spreadsheet.getSheetByName(sheetName);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(sheetName);
  }

  const currentHeaders = sheet
    .getRange(CONFIG.headerRow, 1, 1, Math.max(sheet.getLastColumn(), HEADERS.length))
    .getValues()[0]
    .map((value) => String(value || '').trim());

  const hasHeader = currentHeaders.some((header) => header.toLowerCase() === 'guest name' || header.toLowerCase() === 'name');
  if (!hasHeader) {
    // Preserve a name accidentally entered in row 1 by moving it below the header.
    if (currentHeaders.some((header) => header)) sheet.insertRowsBefore(CONFIG.headerRow, 1);
    sheet.getRange(CONFIG.headerRow, 1, 1, HEADERS.length).setValues([HEADERS]);
  } else {
    // Add any missing backend columns without replacing the user's existing headers.
    const normalized = currentHeaders.map((header) => header.toLowerCase());
    const missing = HEADERS.filter((header) => !normalized.includes(header.toLowerCase()));
    if (missing.length) {
      sheet.getRange(CONFIG.headerRow, sheet.getLastColumn() + 1, 1, missing.length).setValues([missing]);
    }
  }

  sheet.setFrozenRows(CONFIG.headerRow);
  sheet.getRange(CONFIG.headerRow, 1, 1, sheet.getLastColumn()).setFontWeight('bold');
  colorGuestRows_(sheet);
  return jsonResponse_({ ok: true, sheetName, headers: getHeaders_(sheet) });
}

/**
 * Simple trigger: if you manually change RSVP Status in the sheet,
 * the guest name cell is recolored immediately.
 */
function onEdit(event) {
  if (!event || !event.range) return;
  const sheet = event.range.getSheet();
  if (![CONFIG.specialGuestSheetName, CONFIG.guestSheetName].includes(sheet.getName()) || event.range.getRow() <= CONFIG.headerRow) return;
  colorGuestRow_(sheet, event.range.getRow());
}

/** Public GET endpoint: health, guest lookup, or optional list. */
function doGet(event) {
  try {
    const params = (event && event.parameter) || {};
    const action = String(params.action || 'health').toLowerCase();

    if (action === 'health') {
      return jsonResponse_({ ok: true, service: 'wedding-invite-guests' });
    }

    if (action === 'guest' || action === 'lookup') {
      return jsonResponse_(lookupGuest_(params.name, params.sheet));
    }

    if (action === 'guests' && CONFIG.allowGuestListEndpoint) {
      return jsonResponse_({ ok: true, guests: readGuests_() });
    }

    return jsonResponse_({ ok: false, error: 'Unknown action.' });
  } catch (error) {
    return errorResponse_(error);
  }
}

/** Public POST endpoint for RSVP submissions. */
function doPost(event) {
  try {
    const payload = parseRequestBody_(event);
    const name = cleanString_(payload.name);
    const status = cleanString_(payload.status || 'Attending');
    const partySize = Math.max(1, Math.min(20, Number(payload.partySize || 1)));
    const message = cleanString_(payload.message);

    if (!name) {
      return jsonResponse_({ ok: false, error: 'Name is required.' });
    }

    const guest = lookupGuest_(name, payload.sheet);
    if (!guest.found) {
      return jsonResponse_({ ok: false, error: 'That name is not on the selected guest list.' });
    }

    const sheet = getGuestSheet_(guest.sheetName);
    const columns = getColumnMap_(getHeaders_(sheet));
    const row = guest.row;
    const values = sheet.getRange(row, 1, 1, sheet.getLastColumn()).getValues()[0];

    if (columns.status) values[columns.status - 1] = status;
    if (columns.partySize) values[columns.partySize - 1] = partySize;
    if (columns.message) values[columns.message - 1] = message;
    if (columns.submittedAt) values[columns.submittedAt - 1] = new Date();
    sheet.getRange(row, 1, 1, values.length).setValues([values]);
    colorGuestRow_(sheet, row);

    return jsonResponse_({ ok: true, guest: { name: guest.name, status, partySize } });
  } catch (error) {
    return errorResponse_(error);
  }
}

function lookupGuest_(name, sheetName) {
  const requestedName = cleanString_(name);
  if (!requestedName) return { ok: false, found: false, error: 'Name is required.' };

  const normalizedRequested = normalizeName_(requestedName);
  const sheetNames = getSheetNames_(sheetName);

  for (let sheetIndex = 0; sheetIndex < sheetNames.length; sheetIndex += 1) {
    const selectedSheetName = sheetNames[sheetIndex];
    const sheet = getGuestSheet_(selectedSheetName);
    const headers = getHeaders_(sheet);
    const columns = getColumnMap_(headers);
    if (!columns.name) throw new Error('The sheet needs a "Guest Name" or "Name" column.');

    const lastRow = sheet.getLastRow();
    if (lastRow <= CONFIG.headerRow) continue;

    const rows = sheet.getRange(CONFIG.headerRow + 1, 1, lastRow - CONFIG.headerRow, sheet.getLastColumn()).getValues();
    for (let index = 0; index < rows.length; index += 1) {
      const guestName = cleanString_(rows[index][columns.name - 1]);
      if (guestName && normalizeName_(guestName) === normalizedRequested) {
        return {
          ok: true,
          found: true,
          row: index + CONFIG.headerRow + 1,
          name: guestName,
          sheetName: selectedSheetName,
          status: columns.status ? cleanString_(rows[index][columns.status - 1]) : '',
        };
      }
    }
  }

  return { ok: true, found: false };
}

function readGuests_() {
  const sheet = getGuestSheet_(CONFIG.specialGuestSheetName);
  const headers = getHeaders_(sheet);
  const columns = getColumnMap_(headers);
  if (!columns.name || sheet.getLastRow() <= CONFIG.headerRow) return [];

  return sheet
    .getRange(CONFIG.headerRow + 1, 1, sheet.getLastRow() - CONFIG.headerRow, sheet.getLastColumn())
    .getValues()
    .map((row) => ({
      name: cleanString_(row[columns.name - 1]),
      status: columns.status ? cleanString_(row[columns.status - 1]) : '',
    }))
    .filter((guest) => guest.name);
}

function colorGuestRows_(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow <= CONFIG.headerRow) return;
  for (let row = CONFIG.headerRow + 1; row <= lastRow; row += 1) {
    colorGuestRow_(sheet, row);
  }
}

function colorGuestRow_(sheet, row) {
  const headers = getHeaders_(sheet);
  const columns = getColumnMap_(headers);
  if (!columns.name) return;

  const status = columns.status
    ? cleanString_(sheet.getRange(row, columns.status).getValue()).toLocaleLowerCase()
    : '';
  const approvedStatuses = ['attending', 'approved', 'confirmed', 'yes', 'accepted'];
  const color = approvedStatuses.includes(status) ? STATUS_COLORS.approved : STATUS_COLORS.pending;

  // Keep the visual cue on the guest name and RSVP status cells only.
  sheet.getRange(row, columns.name).setBackground(color);
  if (columns.status) sheet.getRange(row, columns.status).setBackground(color);
}

function getSpreadsheet_() {
  return SpreadsheetApp.openById(CONFIG.spreadsheetId);
}

function getGuestSheet_(sheetName) {
  const sheet = getSpreadsheet_().getSheetByName(sheetName);
  if (!sheet) throw new Error('Missing "' + sheetName + '" sheet. Run the appropriate setup function first.');
  return sheet;
}

function getSheetNames_(value) {
  const normalized = cleanString_(value).toLocaleLowerCase();
  if (normalized === 'guest' || normalized === 'guests') return [CONFIG.guestSheetName];
  if (normalized === 'special' || normalized === 'special guest' || normalized === 'specialguests') return [CONFIG.specialGuestSheetName];
  return [CONFIG.specialGuestSheetName, CONFIG.guestSheetName];
}

function getHeaders_(sheet) {
  return sheet.getRange(CONFIG.headerRow, 1, 1, sheet.getLastColumn()).getValues()[0].map((value) => cleanString_(value));
}

function getColumnMap_(headers) {
  const find = (names) => {
    const index = headers.findIndex((header) => names.includes(header.toLowerCase()));
    return index === -1 ? 0 : index + 1;
  };

  return {
    name: find(['guest name', 'name']),
    status: find(['rsvp status', 'status']),
    partySize: find(['party size', 'guests', 'number of guests']),
    message: find(['message', 'notes', 'note']),
    submittedAt: find(['submitted at', 'rsvp date', 'timestamp']),
  };
}

function parseRequestBody_(event) {
  if (!event || !event.postData || !event.postData.contents) return {};
  const raw = event.postData.contents;
  try {
    return JSON.parse(raw);
  } catch (_) {
    return event.parameter || {};
  }
}

function cleanString_(value) {
  return String(value == null ? '' : value).trim();
}

function normalizeName_(value) {
  return cleanString_(value)
    .toLocaleLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

function jsonResponse_(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}

function errorResponse_(error) {
  console.error(error);
  return jsonResponse_({ ok: false, error: 'The server could not complete the request.' });
}
