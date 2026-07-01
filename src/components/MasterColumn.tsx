import { Coffee, Plus } from 'lucide-react'
import { getSlots } from '../bookingUtils'
import type { Booking, Master, Service } from '../types'
import { BookingCard } from './BookingCard'

export function MasterColumn({ master, bookings, services, onCancel, onNoShow }: { master: Master; bookings: Booking[]; services: Service[]; onCancel: (id: string) => void; onNoShow: (id: string) => void }) {
  const items = bookings.filter(item => item.masterId === master.id)
  const occupied = items.filter(item => item.status === 'active').reduce((sum, item) => sum + (services.find(s => s.id === item.serviceId)?.duration || 0) / 30, 0)
  return <section className="card min-w-[270px] flex-1 p-3">
    <header className="mb-3 flex items-center justify-between border-b border-zinc-100 pb-3">
      <div><h3 className="font-bold">{master.name}</h3><p className="text-xs text-zinc-500">{master.worksToday ? `${master.start}–${master.end}` : 'Сегодня выходной'}</p></div>
      <span className={`h-2.5 w-2.5 rounded-full ${master.worksToday ? 'bg-emerald-500' : 'bg-zinc-300'}`}/>
    </header>
    {!master.worksToday ? <div className="flex h-40 flex-col items-center justify-center text-zinc-400"><Coffee size={22}/><p className="mt-2 text-sm">Мастер сегодня не работает</p></div> :
      <div className="space-y-2">
        {items.map(item => { const service = services.find(s => s.id === item.serviceId)!; return <BookingCard key={item.id} booking={item} service={service} onCancel={() => onCancel(item.id)} onNoShow={() => onNoShow(item.id)}/> })}
        <div className="rounded-xl border border-dashed border-zinc-200 p-3 text-xs text-zinc-500"><Plus size={13} className="mr-1 inline"/>Свободно {getSlots(master).length - occupied} слотов по 30 мин.</div>
      </div>}
  </section>
}
