import { MessageCircle, Sparkles } from 'lucide-react'
import type { IncomingRequest, Master, Service } from '../types'
export function IncomingRequestCard({ request, master, service, onCreate }: { request: IncomingRequest; master: Master; service: Service; onCreate: () => void }) {
  return <section className="card border-l-4 border-l-emerald-500">
    <div className="flex items-center justify-between"><span className="flex items-center gap-2 text-xs font-bold text-emerald-700"><MessageCircle size={15}/>{request.source}</span><span className="rounded-full bg-red-50 px-2 py-1 text-[11px] font-bold text-red-600">Новая</span></div>
    <h3 className="mt-4 text-lg font-bold">{request.client}</h3>
    <p className="text-sm text-zinc-500">{request.phone}</p>
    <blockquote className="mt-3 rounded-xl bg-zinc-50 p-3 text-sm leading-relaxed">«{request.message}»</blockquote>
    <div className="mt-3 flex flex-wrap gap-2 text-xs"><span className="rounded-full bg-zinc-100 px-2.5 py-1">{service.name}</span><span className="rounded-full bg-zinc-100 px-2.5 py-1">Мастер: {master.name}</span></div>
    <button onClick={onCreate} className="btn-primary mt-4 w-full"><Sparkles size={16}/>Создать запись</button>
  </section>
}
