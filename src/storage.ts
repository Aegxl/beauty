import { seedBookings } from './seedData'
import type { Booking, Notification } from './types'

const BOOKINGS_KEY = 'studio-bookings-v1'
const NOTIFICATIONS_KEY = 'studio-notifications-v1'
export const loadBookings = (): Booking[] => {
  try { const value = localStorage.getItem(BOOKINGS_KEY); return value ? JSON.parse(value) : seedBookings }
  catch { return seedBookings }
}
export const saveBookings = (items: Booking[]) => localStorage.setItem(BOOKINGS_KEY, JSON.stringify(items))
export const loadNotifications = (): Notification[] => {
  try { const value = localStorage.getItem(NOTIFICATIONS_KEY); return value ? JSON.parse(value) : [] }
  catch { return [] }
}
export const saveNotifications = (items: Notification[]) => localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(items))
