// src/components/BudgetCard.tsx
type Props = { used: number; total: number }

export function BudgetCard({ used, total }: Props) {
  const pct = Math.round((used / total) * 100)

  return (
    <div
      className="mx-[18px] mb-5 rounded-[22px] p-[16px_18px]"
      style={{ background: 'var(--card)', border: '1px solid var(--border-2)' }}
    >
      <div className="flex justify-between items-center mb-3">
        <span className="text-[13px] font-semibold" style={{ color: 'var(--text)' }}>
          Monthly Budget
        </span>
        <span
          className="text-[12px] font-bold rounded-[20px] px-[9px] py-[3px]"
          style={{ color: 'var(--primary)', background: 'var(--primary-dim)' }}
        >
          {pct}%
        </span>
      </div>
      <div className="flex justify-between text-[11px] mb-2" style={{ color: 'var(--text-2)' }}>
        <span>
          Spent{' '}
          <strong style={{ color: 'var(--text)', fontWeight: 600 }}>
            ${used.toLocaleString('en-US')}
          </strong>
        </span>
        <span>
          Budget{' '}
          <strong style={{ color: 'var(--text)', fontWeight: 600 }}>
            ${total.toLocaleString('en-US')}
          </strong>
        </span>
      </div>
      <div className="h-[6px] rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <div
          className="h-full rounded-full"
          style={{
            width: `${pct}%`,
            background: 'linear-gradient(90deg, var(--primary) 0%, #F97316 100%)',
            boxShadow: '0 0 8px var(--primary-glow)',
          }}
        />
      </div>
    </div>
  )
}
