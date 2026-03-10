// src/components/MonthBars.tsx
import type { MonthData } from '../data/mock'

type Props = { data: MonthData[] }

function fmtK(n: number) {
  return n >= 1000 ? `$${(n / 1000).toFixed(1)}k` : `$${n}`
}

export function MonthBars({ data }: Props) {
  return (
    <div
      className="mx-[18px] mb-5 rounded-[22px] p-[14px_18px] flex gap-[14px]"
      style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
    >
      {/* Label */}
      <div className="flex flex-col justify-center gap-1 flex-shrink-0">
        <div className="text-[12px] font-semibold" style={{ color: 'var(--text)' }}>
          Monthly Spend
        </div>
        <div className="text-[10px]" style={{ color: 'var(--text-2)' }}>
          Mar vs previous
        </div>
        <div
          className="inline-flex items-center gap-[3px] text-[11px] font-bold mt-1 rounded-lg px-2 py-[3px]"
          style={{ color: 'var(--success)', background: 'var(--success-dim)' }}
        >
          <svg width="10" height="10" viewBox="0 0 24 24" stroke="currentColor" fill="none"
            strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="18 15 12 9 6 15" />
          </svg>
          −8% saved
        </div>
      </div>

      {/* Bars */}
      <div className="flex items-end gap-2 flex-1 justify-end">
        {data.map((m) => (
          <div key={m.month} className="flex flex-col items-center gap-[6px]">
            <div
              className="w-7 rounded-[6px] flex items-end overflow-hidden"
              style={{ height: 52, background: 'rgba(255,255,255,0.05)' }}
            >
              <div
                className="w-full rounded-[6px]"
                style={{
                  height: `${m.heightPct}%`,
                  background: m.isCurrent
                    ? 'linear-gradient(0deg, var(--primary), #FBBF24)'
                    : 'rgba(148,163,184,0.3)',
                }}
              />
            </div>
            <span
              className="text-[10px]"
              style={{
                color: m.isCurrent ? 'var(--primary)' : 'var(--text-3)',
                fontWeight: m.isCurrent ? 700 : 500,
              }}
            >
              {m.month}
            </span>
            <span
              className="text-[11px] font-semibold"
              style={{ color: m.isCurrent ? 'var(--primary)' : 'var(--text-2)' }}
            >
              {fmtK(m.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
