import { AlertTriangle, ArrowLeft, ArrowRight } from 'lucide-react'
import type { BookingDraft, Master, Service } from '../types'
export function BookingForm({ draft, masters, services, onChange, onBack, onContinue }: { draft: BookingDraft; masters: Master[]; services: Service[]; onChange: (draft: BookingDraft) => void; onBack: () => void; onContinue: () => void }) {
  const set = (key: keyof BookingDraft, value: string) => onChange({ ...draft, [key]: value, ...(key === 'masterId' || key === 'serviceId' || key === 'date' ? { time: '' } : {}) })
  return <main className="mx-auto max-w-2xl px-4 py-6">
    <button onClick={onBack} className="mb-5 flex items-center gap-2 text-sm font-semibold"><ArrowLeft size={17}/>Расписание</button>
    <div className="card p-5 sm:p-6">
      <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">Шаг 1 из 3</p><h1 className="mt-1 text-2xl font-bold">Новая запись</h1><p className="mt-2 text-sm text-zinc-500">Данные перенесены из заявки WhatsApp.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label><span className="label">Клиентка *</span><input required className="field" value={draft.client} onChange={e => set('client', e.target.value)}/></label>
        <label><span className="label">Телефон</span><input className="field" value={draft.phone} onChange={e => set('phone', e.target.value)} placeholder="+7..."/></label>
        <label><span className="label">Услуга *</span><select className="field" value={draft.serviceId} onChange={e => set('serviceId', e.target.value)}>{services.map(s => <option key={s.id} value={s.id}>{s.name} · {s.duration} мин</option>)}</select></label>
        <label><span className="label">Мастер *</span><select className="field" value={draft.masterId} onChange={e => set('masterId', e.target.value)}>{masters.map(m => <option key={m.id} value={m.id}>{m.name}{!m.worksToday ? ' · выходной' : ''}</option>)}</select></label>
        <label><span className="label">Дата *</span><input type="date" className="field" value={draft.date} onChange={e => set('date', e.target.value)}/></label>
        <label><span className="label">Источник</span><select className="field" value={draft.source} onChange={e => set('source', e.target.value)}><option>WhatsApp</option><option>Instagram</option><option>Вручную</option></select></label>
        <label className="sm:col-span-2"><span className="label">Комментарий</span><textarea className="field min-h-20 resize-none" value={draft.comment || ''} onChange={e => set('comment', e.target.value)} placeholder="Необязательно"/></label>
      </div>
      {!draft.phone && <div className="mt-4 flex gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-800"><AlertTriangle size={18} className="shrink-0"/>Телефон не указан. Клиентка не получит напоминание.</div>}
      {!masters.find(m => m.id === draft.masterId)?.worksToday && <div className="mt-4 flex gap-2 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700"><AlertTriangle size={18}/>Мастер сегодня не работает</div>}
      <button disabled={!draft.client || !draft.serviceId || !draft.masterId || !draft.date || !masters.find(m => m.id === draft.masterId)?.worksToday} onClick={onContinue} className="btn-primary mt-6 w-full">Выбрать время <ArrowRight size={16}/></button>
    </div>
  </main>
}
