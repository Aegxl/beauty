import { useEffect, useState } from 'react'
import { Scissors } from 'lucide-react'
import { BookingForm } from './components/BookingForm'
import { BookingSummary } from './components/BookingSummary'
import { IncomingRequestCard } from './components/IncomingRequestCard'
import { NotificationCenter } from './components/NotificationCenter'
import { Schedule } from './components/Schedule'
import { SlotPicker } from './components/SlotPicker'
import { SuccessScreen } from './components/SuccessScreen'
import { incomingRequest, masters, services, today } from './seedData'
import { loadBookings, loadNotifications, saveBookings, saveNotifications } from './storage'
import type { Booking, BookingDraft, Notification } from './types'

type Screen = 'schedule' | 'form' | 'slots' | 'summary' | 'success'
const initialDraft = (): BookingDraft => ({ client: incomingRequest.client, phone: incomingRequest.phone, masterId: incomingRequest.masterId, serviceId: incomingRequest.serviceId, date: today, time: '', source: incomingRequest.source, comment: '' })

export default function App() {
  const [screen, setScreen] = useState<Screen>('schedule')
  const [bookings, setBookings] = useState<Booking[]>(loadBookings)
  const [notifications, setNotifications] = useState<Notification[]>(loadNotifications)
  const [draft, setDraft] = useState<BookingDraft>(initialDraft)
  const [slotError, setSlotError] = useState('')
  const [created, setCreated] = useState<Booking | null>(null)

  useEffect(() => saveBookings(bookings), [bookings])
  useEffect(() => saveNotifications(notifications), [notifications])
  const master = masters.find(item => item.id === draft.masterId)!
  const service = services.find(item => item.id === draft.serviceId)!
  const addNotifications = (items: Omit<Notification, 'id' | 'createdAt'>[]) => {
    const stamp = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
    setNotifications(current => [...items.map((item, index) => ({ ...item, id: `${Date.now()}-${index}`, createdAt: stamp })), ...current])
  }
  const createBooking = () => {
    const booking: Booking = { ...draft, id: crypto.randomUUID(), status: 'active', createdByFlow: true }
    setBookings(current => [...current, booking])
    addNotifications([
      { kind: 'master', text: `${master.name}: новая запись — ${draft.client}, ${draft.time}` },
      ...(draft.phone ? [
        { kind: 'client' as const, text: `${draft.client}: подтверждение записи создано` },
        { kind: 'client' as const, text: `Напоминание клиентке запланировано за 24 часа` },
        { kind: 'client' as const, text: `Напоминание клиентке запланировано за 2 часа` },
      ] : []),
    ])
    setCreated(booking); setScreen('success')
  }
  const updateStatus = (id: string, status: 'cancelled' | 'no-show') => {
    const booking = bookings.find(item => item.id === id)
    if (!booking) return
    setBookings(current => current.map(item => item.id === id ? { ...item, status } : item))
    addNotifications([{ kind: 'system', text: status === 'cancelled' ? `Запись ${booking.client} отменена. Слот снова доступен.` : `${booking.client} не пришла. Зафиксирована 1 неявка.` }])
  }
  const start = () => { setDraft(initialDraft()); setSlotError(''); setScreen('form') }
  if (screen === 'form') return <BookingForm draft={draft} masters={masters} services={services} onChange={setDraft} onBack={() => setScreen('schedule')} onContinue={() => setScreen('slots')}/>
  if (screen === 'slots') return <SlotPicker master={master} service={service} bookings={bookings} services={services} date={draft.date} selected={draft.time} error={slotError} onSelect={(time, error) => { setDraft(value => ({ ...value, time })); setSlotError(error) }} onBack={() => setScreen('form')} onContinue={() => setScreen('summary')}/>
  if (screen === 'summary') return <BookingSummary draft={draft} master={master} service={service} onBack={() => setScreen('slots')} onConfirm={createBooking}/>
  if (screen === 'success' && created) return <SuccessScreen booking={created} master={master} service={service} onSchedule={() => setScreen('schedule')} onAnother={start}/>

  return <div className="min-h-screen">
    <header className="border-b border-black/5 bg-white"><div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4"><div className="flex items-center gap-2.5"><span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-white"><Scissors size={17}/></span><div><p className="font-bold leading-none">Точка</p><p className="mt-1 text-[11px] text-zinc-400">студия маникюра</p></div></div><span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">2 мастера работают</span></div></header>
    <main className="mx-auto max-w-7xl px-4 py-6">
      <div className="mb-7 grid gap-4 lg:grid-cols-[1.2fr_.8fr]"><IncomingRequestCard request={incomingRequest} master={masters[0]} service={services[1]} onCreate={start}/><NotificationCenter notifications={notifications}/></div>
      <Schedule date={today} masters={masters} bookings={bookings} services={services} onCancel={id => updateStatus(id, 'cancelled')} onNoShow={id => updateStatus(id, 'no-show')}/>
    </main>
  </div>
}
