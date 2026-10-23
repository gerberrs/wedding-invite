import { config } from '../config'

const tz = { timeZone: config.timeZone }

/** "july 23, 2027" */
export function longDate(iso = config.date) {
  return new Intl.DateTimeFormat('en-US', { ...tz, month: 'long', day: 'numeric', year: 'numeric' })
    .format(new Date(iso))
    .toLowerCase()
}

/** "saturday · 4:00 pm" */
export function weekdayTime(iso = config.date) {
  const d = new Date(iso)
  const day = new Intl.DateTimeFormat('en-US', { ...tz, weekday: 'long' }).format(d)
  const time = new Intl.DateTimeFormat('en-US', { ...tz, hour: 'numeric', minute: '2-digit' }).format(d)
  return `${day} · ${time}`.toLowerCase()
}

/** RSVP deadline "june 1, 2027" (date-only string, so no time zone shifting). */
export function deadline() {
  const [y, m, d] = config.rsvp.deadline.split('-').map(Number)
  return new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric', year: 'numeric' })
    .format(new Date(Date.UTC(y, m - 1, d)))
    .toLowerCase()
}

export function mapsUrl() {
  return (
    config.venue.mapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${config.venue.name}, ${config.venue.address}`)}`
  )
}
