import type { Booking, IncomingRequest, Master, Service } from './types'

export const today = new Date().toISOString().slice(0, 10)
export const masters: Master[] = [
  { id: 'aliya', name: 'Алия', start: '10:00', end: '19:00', worksToday: true },
  { id: 'zhanara', name: 'Жанара', start: '11:00', end: '20:00', worksToday: true },
  { id: 'madina', name: 'Мадина', start: '10:00', end: '19:00', worksToday: false },
]
export const services: Service[] = [
  { id: 'basic', name: 'Маникюр без покрытия', duration: 60, price: 7000 },
  { id: 'gel', name: 'Маникюр с покрытием', duration: 90, price: 12000 },
  { id: 'extension', name: 'Наращивание', duration: 120, price: 18000 },
  { id: 'removal', name: 'Снятие покрытия', duration: 30, price: 3000 },
]
export const seedBookings: Booking[] = [
  { id: 'seed-1', client: 'Дина', phone: '', masterId: 'aliya', serviceId: 'gel', date: today, time: '12:00', source: 'Вручную', status: 'active' },
  { id: 'seed-2', client: 'Сауле', phone: '', masterId: 'aliya', serviceId: 'basic', date: today, time: '16:00', source: 'Вручную', status: 'active' },
  { id: 'seed-3', client: 'Лаура', phone: '', masterId: 'zhanara', serviceId: 'extension', date: today, time: '14:00', source: 'Вручную', status: 'active' },
]
export const incomingRequest: IncomingRequest = { id: 'request-1', source: 'WhatsApp', client: 'Аружан', phone: '+7 701 111 22 33', message: 'Здравствуйте, хочу маникюр с покрытием сегодня после обеда, желательно к Алие', serviceId: 'gel', masterId: 'aliya' }
