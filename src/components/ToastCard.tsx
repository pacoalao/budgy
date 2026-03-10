// src/components/ToastCard.tsx
import type { ToastEntry } from '../data/mock'

type Props = { entry: ToastEntry; delay?: number }

export function ToastCard({ entry, delay = 0 }: Props) {
  const isIncome = entry.type === 'income'

  return (
    <div
      className="flex items-center gap-3 rounded-[16px] p-[12px_14px]"
      style={{
        background: 'var(--card-hi2)',
        border: '1px solid rgba(139,92,246,0.25)',
        boxShadow: '0 8px 24px rgba(0,0,0,0.45)',
        animation: `slideUp 0.35s cubic-bezier(0.34,1.56,0.64,1) ${delay}ms both`,
      }}
    >
      <span
        className="text-[10px] font-bold tracking-[.06em] uppercase rounded-[6px] px-[7px] py-[2px] flex-shrink-0"
        style={{
          color: isIncome ? 'var(--success)' : 'var(--accent)',
          background: isIncome ? 'var(--success-dim)' : 'var(--accent-dim)',
        }}
      >
        {entry.type}
      </span>

      <div className="flex-1 min-w-0">
        <div className="text-[13px] font-semibold truncate" style={{ color: 'var(--text)' }}>
          {entry.name}
        </div>
        <div className="text-[11px]" style={{ color: 'var(--text-2)' }}>
          {entry.meta}
        </div>
      </div>

      <span
        className="text-[14px] font-bold flex-shrink-0"
        style={{
          color: isIncome ? 'var(--success)' : 'var(--danger)',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {isIncome ? '+' : '−'}${entry.amount.toFixed(2)}
      </span>
    </div>
  )
}
