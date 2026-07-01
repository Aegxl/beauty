import type { Booking, Master, Service } from './types'

export const toMinutes = (time: string) => { const [h, m] = time.split(':').map(Number); return h * 60 + m }
export const toTime = (minutes: number) => `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
export const endTime = (time: string, duration: number) => toTime(toMinutes(time) + duration)
export const overlaps = (start: number, end: number, booking: Booking, services: Service[]) => {
  const service = services.find(item => item.id === booking.serviceId)
  if (!service || booking.status !== 'active') return false
  const bookingStart = toMinutes(booking.time)
  return start < bookingStart + service.duration && end > bookingStart
}
export const slotError = (time: string, master: Master, service: Service, bookings: Booking[], services: Service[], date: string) => {
  if (!master.worksToday) return 'Мастер сегодня не работает'
  const start = toMinutes(time)
  const end = start + service.duration
  if (start < toMinutes(master.start) || end > toMinutes(master.end)) return 'Услуга не помещается в рабочий день мастера.'
  if (bookings.some(item => item.masterId === master.id && item.date === date && overlaps(start, end, item, services))) return 'Это время занято. Выберите другой слот.'
  return ''
}
export const getSlots = (master: Master) => {
  const slots: string[] = []
  for (let value = toMinutes(master.start); value < toMinutes(master.end); value += 30) slots.push(toTime(value))
  return slots
}
export const nearestAvailable = (time: string, master: Master, service: Service, bookings: Booking[], services: Service[], date: string) =>
  getSlots(master).filter(slot => !slotError(slot, master, service, bookings, services, date)).sort((a, b) => Math.abs(toMinutes(a) - toMinutes(time)) - Math.abs(toMinutes(b) - toMinutes(time))).slice(0, 3)
