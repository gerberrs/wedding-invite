/* eslint-disable no-unused-vars -- doPost/doGet are called by Apps Script */
/**
 * RSVP receiver for the wedding invite.
 *
 * Paste this whole file into Extensions → Apps Script of your Google Sheet,
 * then deploy it as a web app (see README → "RSVPs to Google Sheets").
 * Each reply is appended as a new row in the "RSVPs" tab.
 */

const SHEET_NAME = 'RSVPs'
const HEADERS = ['Submitted at', 'Full name', 'Email', 'Attending', 'Guests', 'Dietary notes', 'Message']

function doPost(e) {
  const lock = LockService.getScriptLock()
  lock.waitLock(10000) // avoid two replies writing the same row at once
  try {
    const p = (e && e.parameter) || {}
    if (!p.name || !p.email || !p.attending) {
      return json({ result: 'error', error: 'Missing required fields' })
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet()
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME)
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS)
      sheet.setFrozenRows(1)
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold')
    }

    sheet.appendRow([
      new Date(),
      clean(p.name),
      clean(p.email),
      p.attending === 'yes' ? 'Yes' : 'No',
      Number(p.guests) || 0,
      clean(p.dietary),
      clean(p.message),
    ])

    return json({ result: 'success' })
  } catch (err) {
    return json({ result: 'error', error: String(err) })
  } finally {
    lock.releaseLock()
  }
}

/** Lets you open the web app URL in a browser to check it's live. */
function doGet() {
  return json({ result: 'ok', message: 'RSVP endpoint is running' })
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}

/** Trims input and stops values starting with = + - @ from being run as formulas. */
function clean(value) {
  const s = String(value || '').trim().slice(0, 2000)
  return /^[=+\-@]/.test(s) ? "'" + s : s
}
