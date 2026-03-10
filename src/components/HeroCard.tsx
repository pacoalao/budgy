// src/components/HeroCard.tsx
import type { Stats } from '../data/mock'

type Props = {
  stats: Pick<Stats, 'balance' | 'income' | 'spent' | 'vsLastMonth'>
}

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function fmtK(n: number) {
  return n >= 1000 ? `$${(n / 1000).toFixed(1)}k` : `$${n}`
}

export function HeroCard({ stats }: Props) {
  return (
    <div
      className="mx-[18px] mb-4 rounded-[28px] p-[22px] relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1A2A5E 0%, #0E1F4A 50%, #160F3A 100%)',
        border: '1px solid rgba(139,92,246,0.22)',
      }}
    >
      {/* Decorative glows */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: -40, right: -40, width: 160, height: 160,
          background: 'radial-gradient(circle, rgba(139,92,246,0.22) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: -30, left: -20, width: 120, height: 120,
          background: 'radial-gradient(circle, rgba(245,158,11,0.12) 0%, transparent 70%)',
        }}
      />

      {/* Top row */}
      <div className="flex justify-between items-start mb-[14px]">
        <div>
          <div
            className="text-[11px] font-medium uppercase tracking-[.06em] mb-[5px]"
            style={{ color: 'rgba(148,163,184,.7)' }}
          >
            Current Balance
          </div>
          <div
            className="text-[34px] font-extrabold leading-none"
            style={{ color: 'var(--text)', letterSpacing: '-.02em' }}
          >
            ${fmt(stats.balance)}
          </div>
        </div>
        <div
          className="rounded-[20px] px-[11px] py-[5px] text-[11px] font-medium"
          style={{
            background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: 'var(--text-2)',
          }}
        >
          Mar '26
        </div>
      </div>

      {/* Stats row */}
      <div className="flex gap-[18px] mb-4">
        <div className="flex flex-col gap-[3px]">
          <span className="text-[10px] font-medium uppercase tracking-[.06em]" style={{ color: 'var(--text-3)' }}>
            Income
          </span>
          <span className="text-[13px] font-semibold" style={{ color: 'var(--success)' }}>
            +{fmtK(stats.income)}
          </span>
        </div>
        <div style={{ width: 1, background: 'rgba(255,255,255,0.08)' }} />
        <div className="flex flex-col gap-[3px]">
          <span className="text-[10px] font-medium uppercase tracking-[.06em]" style={{ color: 'var(--text-3)' }}>
            Spent
          </span>
          <span className="text-[13px] font-semibold" style={{ color: 'var(--danger)' }}>
            −{fmtK(stats.spent)}
          </span>
        </div>
        <div style={{ width: 1, background: 'rgba(255,255,255,0.08)' }} />
        <div className="flex flex-col gap-[3px]">
          <span className="text-[10px] font-medium uppercase tracking-[.06em]" style={{ color: 'var(--text-3)' }}>
            vs Feb
          </span>
          <span className="text-[13px] font-semibold" style={{ color: 'var(--success)' }}>
            ↑ {stats.vsLastMonth}%
          </span>
        </div>
      </div>

      {/* Sparkline */}
      <svg
        viewBox="0 0 330 48"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="w-full"
        style={{ height: 48, display: 'block' }}
      >
        <defs>
          <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity=".28" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0,38 C20,38 25,30 45,28 C65,26 75,32 95,25 C115,18 125,30 145,22 C165,14 175,26 195,18 C215,10 225,22 245,14 C265,6 275,18 295,10 C310,4 320,8 330,6"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M0,38 C20,38 25,30 45,28 C65,26 75,32 95,25 C115,18 125,30 145,22 C165,14 175,26 195,18 C215,10 225,22 245,14 C265,6 275,18 295,10 C310,4 320,8 330,6 L330,48 L0,48 Z"
          fill="url(#sparkGrad)"
        />
        <circle cx="95"  cy="25" r="2.5" fill="#F59E0B" opacity=".7" />
        <circle cx="195" cy="18" r="2.5" fill="#F59E0B" opacity=".7" />
        <circle cx="330" cy="6"  r="3"   fill="#F59E0B" />
      </svg>
    </div>
  )
}
