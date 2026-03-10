// src/components/BottomNav.tsx

type Tab = 'home' | 'analytics' | 'wallet' | 'profile'
type Props = { active: Tab }

function HomeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  )
}

function AnalyticsIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  )
}

function WalletIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <line x1="2" y1="10" x2="22" y2="10" />
    </svg>
  )
}

function ProfileIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20v-1a8 8 0 0 1 16 0v1" />
    </svg>
  )
}

const TABS: { id: Tab; label: string; Icon: () => React.ReactElement }[] = [
  { id: 'home',      label: 'Home',      Icon: HomeIcon },
  { id: 'analytics', label: 'Analytics', Icon: AnalyticsIcon },
  { id: 'wallet',    label: 'Wallet',    Icon: WalletIcon },
  { id: 'profile',   label: 'Profile',   Icon: ProfileIcon },
]

export function BottomNav({ active }: Props) {
  return (
    <div
      className="absolute bottom-0 left-0 right-0 h-20 flex items-center justify-around px-2.5 pb-4 z-20"
      style={{
        background: 'rgba(15,23,42,0.92)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid var(--border-2)',
      }}
    >
      {TABS.map(({ id, label, Icon }) => {
        const isActive = id === active
        return (
          <div
            key={id}
            className="flex flex-col items-center gap-[5px] cursor-pointer rounded-[14px] px-4 py-1.5 transition-colors duration-150"
            style={{ color: isActive ? 'var(--primary)' : 'var(--text-3)' }}
          >
            <Icon />
            <span className="text-[10px] font-medium">{label}</span>
          </div>
        )
      })}
    </div>
  )
}
