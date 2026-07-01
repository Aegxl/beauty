import type { BookingStatus } from '../types'
const styles = { active: 'bg-emerald-50 text-emerald-700', cancelled: 'bg-zinc-100 text-zinc-500', 'no-show': 'bg-amber-50 text-amber-700' }
const labels = { active: 'Запись', cancelled: 'Отменена', 'no-show': 'Не пришла' }
export function StatusBadge({ status }: { status: BookingStatus }) {
  return <span className={`rounded-full px-2 py-1 text-[11px] font-semibold ${styles[status]}`}>{labels[status]}</span>
}
