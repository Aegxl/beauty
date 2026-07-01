import { BellRing, CalendarCheck, Check, CheckCircle2, MessageCircle, RotateCcw } from 'lucide-react'
import { endTime } from '../bookingUtils'
import type { Booking, Master, Service } from '../types'
export function SuccessScreen({ booking, master, service, onSchedule, onAnother }: { booking: Booking; master: Master; service: Service; onSchedule: () => void; onAnother: () => void }) {
  const statuses = [{ icon: CalendarCheck, text: 'Слот заблокирован' }, { icon: BellRing, text: 'Мастер уведомлён' }, ...(booking.phone ? [{ icon: MessageCircle, text: 'Клиентке отправлено подтверждение' }, { icon: Check, text: 'Напоминание за 24 часа создано' }, { icon: Check, text: 'Напоминание за 2 часа создано' }] : [])]
  return <main className="mx-auto max-w-xl px-4 py-8"><div className="card p-6 text-center sm:p-8"><CheckCircle2 className="mx-auto text-emerald-600" size={48}/><h1 className="mt-4 text-2xl font-bold">Запись создана</h1><p className="mt-2 text-sm text-zinc-500">Аружан записана к мастеру {master.name}</p>
    <div className="my-6 rounded-2xl bg-zinc-50 p-4 text-left"><p className="font-bold">{service.name}</p><p className="mt-1 text-sm text-zinc-600">{booking.time}–{endTime(booking.time, service.duration)} · {service.duration} минут</p><p className="mt-2 text-lg font-bold">{service.price.toLocaleString('ru-RU')} ₸</p></div>
    <div className="space-y-2 text-left">{statuses.map(({ icon: Icon, text }) => <div key={text} className="flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-sm font-medium text-emerald-800"><Icon size={17}/>{text}</div>)}</div>
    <div className="mt-6 grid gap-3 sm:grid-cols-2"><button onClick={onSchedule} className="btn-primary">Вернуться в расписание</button><button onClick={onAnother} className="btn-secondary"><RotateCcw size={16}/>Создать ещё запись</button></div></div></main>
}
