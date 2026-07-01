import { ArrowLeft, Bell, CalendarDays, Clock, MessageCircle, UserRound } from 'lucide-react'
import { endTime } from '../bookingUtils'
import type { BookingDraft, Master, Service } from '../types'
export function BookingSummary({ draft, master, service, onBack, onConfirm }: { draft: BookingDraft; master: Master; service: Service; onBack: () => void; onConfirm: () => void }) {
  const rows = [['Клиентка', draft.client], ['Телефон', draft.phone || 'Не указан'], ['Мастер', master.name], ['Услуга', service.name], ['Длительность', `${service.duration} минут`], ['Цена', `${service.price.toLocaleString('ru-RU')} ₸`], ['Дата', new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long' }).format(new Date(`${draft.date}T12:00:00`))], ['Время', `${draft.time}–${endTime(draft.time, service.duration)}`], ['Источник', draft.source]]
  return <main className="mx-auto max-w-2xl px-4 py-6"><button onClick={onBack} className="mb-5 flex items-center gap-2 text-sm font-semibold"><ArrowLeft size={17}/>Изменить время</button>
    <div className="card p-5 sm:p-6"><p className="text-xs font-bold uppercase tracking-widest text-zinc-400">Шаг 3 из 3</p><h1 className="mt-1 text-2xl font-bold">Проверьте запись</h1>
      <div className="mt-6 divide-y divide-zinc-100">{rows.map(([label, value]) => <div key={label} className="flex justify-between gap-4 py-3 text-sm"><span className="text-zinc-500">{label}</span><strong className="text-right">{value}</strong></div>)}</div>
      <div className="mt-5 rounded-xl bg-zinc-50 p-4"><p className="flex items-center gap-2 text-sm font-bold"><Bell size={16}/>После подтверждения</p><ul className="mt-3 space-y-2 text-sm text-zinc-600"><li className="flex gap-2"><UserRound size={15}/>Мастер получит уведомление</li>{draft.phone && <><li className="flex gap-2"><MessageCircle size={15}/>Клиентке уйдёт подтверждение</li><li className="flex gap-2"><CalendarDays size={15}/>Напоминания за 24 часа и 2 часа</li></>}<li className="flex gap-2"><Clock size={15}/>Слот будет заблокирован</li></ul></div>
      <div className="mt-6 grid grid-cols-2 gap-3"><button onClick={onBack} className="btn-secondary">Назад</button><button onClick={onConfirm} className="btn-primary">Подтвердить запись</button></div>
    </div></main>
}
