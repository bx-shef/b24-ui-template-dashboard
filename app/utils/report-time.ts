// Reports and inbox use the same business day on the server and in the browser.
export const reportTimeZone = 'Europe/Minsk'

const dateKey = new Intl.DateTimeFormat('en-CA', {
  timeZone: reportTimeZone, year: 'numeric', month: '2-digit', day: '2-digit'
})
const time = new Intl.DateTimeFormat('ru-RU', {
  timeZone: reportTimeZone, hour: '2-digit', minute: '2-digit'
})
const day = new Intl.DateTimeFormat('ru-RU', {
  timeZone: reportTimeZone, day: '2-digit', month: 'short'
})

export function formatInboxDate(value: string, reference: Date) {
  const date = new Date(value)
  return dateKey.format(date) === dateKey.format(reference) ? time.format(date) : day.format(date)
}
