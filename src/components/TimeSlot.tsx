type Props = { time: string; state: 'free' | 'busy' | 'unavailable' | 'selected' | 'conflict'; onClick?: () => void }
const styles = {
  free: 'border-zinc-200 bg-white hover:border-zinc-400',
  busy: 'cursor-not-allowed border-transparent bg-zinc-100 text-zinc-400 line-through',
  unavailable: 'cursor-not-allowed border-transparent bg-zinc-50 text-zinc-300',
  selected: 'border-ink bg-ink text-white',
  conflict: 'border-red-300 bg-red-50 text-red-700',
}
export function TimeSlot({ time, state, onClick }: Props) {
  return <button type="button" onClick={onClick} className={`min-h-11 rounded-xl border text-sm font-medium transition ${styles[state]}`}>{time}</button>
}
