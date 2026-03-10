// src/components/ChatFab.tsx

type Props = { onClick: () => void }

export function ChatFab({ onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="absolute flex items-center justify-center rounded-full cursor-pointer z-30"
      style={{
        bottom: 92,
        right: 20,
        width: 52,
        height: 52,
        background: 'linear-gradient(135deg, var(--accent) 0%, #7C3AED 100%)',
        boxShadow: '0 4px 20px rgba(139,92,246,0.5), 0 0 0 6px rgba(139,92,246,0.12)',
        border: 'none',
      }}
      aria-label="Open AI assistant"
    >
      {/* Pulse ring */}
      <span
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 52,
          height: 52,
          background: 'rgba(139,92,246,0.35)',
          animation: 'fabPulse 2.4s ease-out infinite',
        }}
      />
      {/* Chat icon */}
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
        stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <path d="M12 8v4M10 10h4" strokeWidth="2.2" />
      </svg>
    </button>
  )
}
