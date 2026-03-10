// src/components/StatusBar.tsx
export function StatusBar() {
  return (
    <div className="flex justify-between items-center px-7 pt-14 pb-2">
      <span className="text-[15px] font-semibold" style={{ color: 'var(--text)' }}>
        9:41
      </span>
      <div className="flex items-center gap-1.5">
        {/* Signal */}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--text)">
          <rect x="1" y="15" width="3" height="6" rx=".5" />
          <rect x="6" y="11" width="3" height="10" rx=".5" />
          <rect x="11" y="7" width="3" height="14" rx=".5" />
          <rect x="16" y="3" width="3" height="18" rx=".5" opacity=".35" />
        </svg>
        {/* Wifi */}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text)" strokeWidth="2" strokeLinecap="round">
          <path d="M5 12.55a11 11 0 0 1 14.08 0" />
          <path d="M1.42 9a16 16 0 0 1 21.16 0" />
          <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
          <circle cx="12" cy="20" r="1" fill="var(--text)" />
        </svg>
        {/* Battery */}
        <svg width="24" height="12" viewBox="0 0 24 12">
          <rect x="0" y="1" width="21" height="10" rx="2.5" stroke="var(--text)" strokeWidth="1.4" fill="none" />
          <rect x="22" y="4" width="2" height="4" rx="1" fill="var(--text)" opacity=".6" />
          <rect x="1.5" y="2.5" width="14" height="7" rx="1.5" fill="var(--text)" />
        </svg>
      </div>
    </div>
  )
}
