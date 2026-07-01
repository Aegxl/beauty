import { Bell, CheckCircle2 } from 'lucide-react'
import type { Notification } from '../types'
export function NotificationCenter({ notifications }: { notifications: Notification[] }) {
  return <section className="card">
    <div className="mb-3 flex items-center justify-between"><h2 className="flex items-center gap-2 font-bold"><Bell size={18}/>Уведомления</h2>{notifications.length > 0 && <span className="rounded-full bg-ink px-2 py-0.5 text-xs text-white">{notifications.length}</span>}</div>
    {notifications.length === 0 ? <p className="text-sm text-zinc-500">Новых уведомлений нет</p> :
      <div className="space-y-3">{notifications.slice(0, 6).map(item => <div key={item.id} className="flex gap-2 border-t border-zinc-100 pt-3 first:border-0 first:pt-0"><CheckCircle2 className="mt-0.5 shrink-0 text-emerald-600" size={16}/><div><p className="text-sm">{item.text}</p><p className="mt-0.5 text-[11px] text-zinc-400">{item.createdAt}</p></div></div>)}</div>}
  </section>
}
