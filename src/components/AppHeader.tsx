// src/components/AppHeader.tsx

function BellIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="var(--text-2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  )
}

export function AppHeader() {
  return (
    <div className="flex justify-between items-center px-[22px] pb-[18px] pt-2.5">
      <div className="flex items-center gap-[11px]">
        <div
          className="w-[38px] h-[38px] rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
          style={{
            background: 'linear-gradient(135deg, var(--primary) 0%, #F97316 100%)',
            color: '#0F172A',
          }}
        >
          AK
        </div>
        <div className="flex flex-col">
          <span className="text-[11px] font-normal" style={{ color: 'var(--text-2)' }}>
            Good morning,
          </span>
          <span className="text-[15px] font-bold leading-tight" style={{ color: 'var(--text)' }}>
            Alex Kim
          </span>
        </div>
      </div>
      <div
        className="relative w-[38px] h-[38px] rounded-xl flex items-center justify-center cursor-pointer"
        style={{ background: 'var(--card)', border: '1px solid var(--border-2)' }}
      >
        <BellIcon />
        <span
          className="absolute top-[9px] right-[9px] w-[7px] h-[7px] rounded-full"
          style={{ background: 'var(--danger)', border: '1.5px solid var(--bg)' }}
        />
      </div>
    </div>
  )
}
