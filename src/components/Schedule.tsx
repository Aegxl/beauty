import { CalendarDays } from 'lucide-react'
import type { Booking, Master, Service } from '../types'
import { MasterColumn } from './MasterColumn'
export function Schedule({ date, masters, bookings, services, onCancel, onNoShow }: { date: string; masters: Master[]; bookings: Booking[]; services: Service[]; onCancel: (id: string) => void; onNoShow: (id: string) => void }) {
  return <section>
    <div className="mb-4 flex items-end justify-between"><div><p className="mb-1 text-xs font-bold uppercase tracking-widest text-zinc-400">Расписание</p><h2 className="flex items-center gap-2 text-xl font-bold"><CalendarDays size={20}/>{new Intl.DateTimeFormat('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(`${date}T12:00:00`))}</h2></div><span className="hidden text-xs text-zinc-500 sm:block">Шаг 30 минут</span></div>
    <div className="flex gap-3 overflow-x-auto pb-3">{masters.map(master => <MasterColumn key={master.id} master={master} bookings={bookings.filter(b => b.date === date)} services={services} onCancel={onCancel} onNoShow={onNoShow}/>)}</div>
  </section>
}
