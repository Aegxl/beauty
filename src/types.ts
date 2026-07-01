export type Master = { id: string; name: string; start: string; end: string; worksToday: boolean }
export type Service = { id: string; name: string; duration: number; price: number }
export type BookingStatus = 'active' | 'cancelled' | 'no-show'
export type Booking = { id: string; client: string; phone: string; masterId: string; serviceId: string; date: string; time: string; source: string; comment?: string; status: BookingStatus; createdByFlow?: boolean }
export type Notification = { id: string; text: string; kind: 'master' | 'client' | 'system'; createdAt: string }
export type IncomingRequest = { id: string; source: string; client: string; phone: string; message: string; serviceId: string; masterId: string }
export type BookingDraft = Omit<Booking, 'id' | 'status' | 'createdByFlow'>
