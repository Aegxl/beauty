import { AlertCircle, ArrowLeft } from 'lucide-react'
import { getSlots, nearestAvailable, overlaps, slotError, toMinutes } from '../bookingUtils'
import type { Booking, Master, Service } from '../types'
import { TimeSlot } from './TimeSlot'

export function SlotPicker({ master, service, bookings, services, date, selected, error, onSelect, onBack, onContinue }: { master: Master; service: Service; bookings: Booking[]; services: Service[]; date: string; selected: string; error: string; onSelect: (time: string, error: string) => void; onBack: () => void; onContinue: () => void }) {
  const slots = master.worksToday ? getSlots(master) : []
  const suggestions = error && selected ? nearestAvailable(selected, master, service, bookings, services, date) : []
  return <main className="mx-auto max-w-2xl px-4 py-6">
    <button onClick={onBack} className="mb-5 flex items-center gap-2 text-sm font-semibold"><ArrowLeft size={17}/>Назад к форме</button>
    <div className="card">
      <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">Шаг 2 из 3</p>
      <h1 className="mt-1 text-2xl font-bold">Выберите время</h1>
      <p className="mt-2 text-sm text-zinc-500">{master.name} · {service.name} · {service.duration} минут</p>
      {!master.worksToday ? <div className="mt-6 rounded-xl bg-amber-50 p-4 text-sm font-semibold text-amber-800">Мастер сегодня не работает</div> :
      <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-4">
        {slots.map(time => {
          const start = toMinutes(time), end = start + service.duration
          const hasConflict = bookings.some(b => b.masterId === master.id && b.date === date && overlaps(start, end, b, services))
          const tooLate = end > toMinutes(master.end)
          const state = time === selected ? (error ? 'conflict' : 'selected') : hasConflict ? 'busy' : tooLate ? 'unavailable' : 'free'
          return <TimeSlot key={time} time={time} state={state} onClick={() => onSelect(time, slotError(time, master, service, bookings, services, date))}/>
        })}
      </div>}
      {error && master.worksToday && <div className="mt-5 rounded-xl border border-red-100 bg-red-50 p-4">
        <p className="flex gap-2 text-sm font-semibold text-red-700"><AlertCircle size={17}/>{error}</p>
        {suggestions.length > 0 && <div className="mt-3"><p className="mb-2 text-xs text-red-600">Ближайшие доступные варианты</p><div className="flex gap-2">{suggestions.map(time => <button key={time} onClick={() => onSelect(time, '')} className="rounded-lg bg-white px-3 py-2 text-sm font-bold text-ink shadow-sm">{time}</button>)}</div></div>}
      </div>}
      <div className="mt-6 flex justify-end"><button disabled={!selected || !!error || !master.worksToday} onClick={onContinue} className="btn-primary w-full sm:w-auto">Продолжить</button></div>
    </div>
  </main>
}
