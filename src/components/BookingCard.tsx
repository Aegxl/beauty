import { Clock, UserRound } from 'lucide-react'
import { endTime } from '../bookingUtils'
import type { Booking, Service } from '../types'
import { StatusBadge } from './StatusBadge'

export function BookingCard({ booking, service, onCancel, onNoShow }: { booking: Booking; service: Service; onCancel: () => void; onNoShow: () => void }) {
  return <article className={`rounded-xl border p-3 ${booking.status === 'active' ? 'border-zinc-200 bg-white' : 'border-zinc-100 bg-zinc-50 opacity-75'}`}>
    <div className="flex items-start justify-between gap-2">
      <div><div className="flex items-center gap-1.5 text-sm font-bold"><UserRound size={14}/>{booking.client}</div><p className="mt-1 text-xs text-zinc-500">{service.name}</p></div>
      <StatusBadge status={booking.status}/>
    </div>
    <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold"><Clock size={13}/>{booking.time}–{endTime(booking.time, service.duration)}</div>
    {booking.status === 'no-show' && <p className="mt-2 text-xs font-semibold text-amber-700">У клиентки: 1 неявка</p>}
    {booking.createdByFlow && booking.status === 'active' && <div className="mt-3 flex gap-2">
      <button onClick={onCancel} className="text-xs font-semibold text-red-600">Отменить</button>
      <button onClick={onNoShow} className="text-xs font-semibold text-amber-700">Не пришла</button>
    </div>}
  </article>
}
