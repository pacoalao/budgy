// src/components/ChatDrawer.tsx
import { useRef, useCallback } from 'react'
import type { ChatMsg, ToastEntry } from '../data/mock'
import { ToastCard } from './ToastCard'

type Props = {
  open: boolean
  onClose: () => void
  messages: ChatMsg[]
  toasts: ToastEntry[]
  suggestions: string[]
}

function BotAvatar() {
  return (
    <div
      className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 self-end"
      style={{ background: 'linear-gradient(135deg, var(--accent), #7C3AED)' }}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
        stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="10" rx="2" />
        <path d="M12 2v4M8 2h8" />
        <circle cx="9" cy="16" r="1" fill="#fff" stroke="none" />
        <circle cx="15" cy="16" r="1" fill="#fff" stroke="none" />
      </svg>
    </div>
  )
}

function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="var(--text-2)" strokeWidth="2" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

function SendIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
      stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  )
}

const DRAG_THRESHOLD = 80

export function ChatDrawer({ open, onClose, messages, toasts, suggestions }: Props) {
  const drawerRef = useRef<HTMLDivElement>(null)
  const dragState = useRef<{ startY: number; dragging: boolean }>({ startY: 0, dragging: false })

  const onPointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    dragState.current = { startY: e.clientY, dragging: true }
    e.currentTarget.setPointerCapture(e.pointerId)
    if (drawerRef.current) {
      drawerRef.current.style.transition = 'none'
    }
  }, [])

  const onPointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.dragging) return
    const delta = e.clientY - dragState.current.startY
    if (delta > 0 && drawerRef.current) {
      drawerRef.current.style.transform = `translateY(${delta}px)`
    }
  }, [])

  const onPointerUp = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.dragging) return
    dragState.current.dragging = false
    const delta = e.clientY - dragState.current.startY
    if (drawerRef.current) {
      drawerRef.current.style.transition = ''
    }
    if (delta >= DRAG_THRESHOLD) {
      onClose()
      setTimeout(() => {
        if (drawerRef.current) drawerRef.current.style.transform = ''
      }, 300)
    } else {
      if (drawerRef.current) drawerRef.current.style.transform = ''
    }
  }, [onClose])

  if (!open) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="absolute inset-0 z-40"
        style={{ background: 'rgba(7,13,26,0.55)', backdropFilter: 'blur(2px)' }}
        onClick={onClose}
      />

      {/* Toast stack */}
      <div className="absolute left-[18px] right-[18px] z-50 flex flex-col gap-2" style={{ bottom: 378 }}>
        {toasts.map((t, i) => (
          <ToastCard key={t.id} entry={t} delay={i * 110} />
        ))}
      </div>

      {/* Drawer */}
      <div
        ref={drawerRef}
        className="absolute bottom-0 left-0 right-0 z-50 flex flex-col"
        style={{
          height: 370,
          background: 'var(--surface)',
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
          borderTop: '1px solid var(--border-2)',
          boxShadow: '0 -12px 48px rgba(0,0,0,0.5)',
          animation: 'drawerUp 0.38s cubic-bezier(0.34,1.2,0.64,1) both',
          transition: 'transform 0.3s cubic-bezier(0.34,1.2,0.64,1)',
          touchAction: 'none',
        }}
      >
        {/* Drag handle zone — captures pointer events */}
        <div
          className="cursor-grab active:cursor-grabbing select-none"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
        >
          {/* Visual handle bar */}
          <div
            className="mx-auto mt-3 rounded-full flex-shrink-0"
            style={{ width: 38, height: 4, background: 'rgba(255,255,255,0.15)' }}
          />

          {/* Header */}
          <div className="flex justify-between items-center px-5 pt-[14px] pb-2.5">
            <div>
              <div className="text-[15px] font-bold" style={{ color: 'var(--text)' }}>
                AI Assistant
              </div>
              <div className="text-[11px] mt-[1px]" style={{ color: 'var(--text-2)' }}>
                Add expenses &amp; income by typing
              </div>
            </div>
            <button
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => { e.stopPropagation(); onClose() }}
              className="w-[30px] h-[30px] rounded-full flex items-center justify-center cursor-pointer border-none"
              style={{ background: 'rgba(255,255,255,0.07)' }}
              aria-label="Close drawer"
            >
              <CloseIcon />
            </button>
          </div>
        </div>

        {/* Suggestion chips */}
        <div className="flex gap-2 px-5 pb-3 overflow-x-auto flex-shrink-0">
          {suggestions.map((s) => (
            <div
              key={s}
              className="whitespace-nowrap text-[11px] font-medium rounded-[20px] px-3 py-[5px] cursor-pointer flex-shrink-0 transition-colors duration-150"
              style={{
                color: 'var(--text-2)',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--border-2)',
              }}
            >
              {s}
            </div>
          ))}
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-1.5 flex flex-col gap-2.5">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : ''}`}>
              {msg.role === 'bot' && <BotAvatar />}
              <div
                className="max-w-[78%] px-[14px] py-2.5 text-[13px] leading-relaxed"
                style={
                  msg.role === 'bot'
                    ? {
                        background: 'var(--card-hi)',
                        border: '1px solid var(--border-2)',
                        borderRadius: '18px 18px 18px 5px',
                        color: 'var(--text)',
                      }
                    : {
                        background: 'linear-gradient(135deg, var(--accent) 0%, #7C3AED 100%)',
                        borderRadius: '18px 18px 5px 18px',
                        color: '#fff',
                      }
                }
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div
          className="flex items-center gap-2.5 px-4 pt-3 pb-6 flex-shrink-0"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <input
            type="text"
            placeholder="e.g. Gas station $58 or salary $3200…"
            className="flex-1 rounded-[22px] px-4 py-[11px] text-[13px] outline-none"
            style={{
              background: 'var(--card)',
              border: '1px solid var(--border-2)',
              color: 'var(--text)',
              fontFamily: 'inherit',
            }}
            onFocus={(e) => (e.target.style.borderColor = 'rgba(139,92,246,.5)')}
            onBlur={(e)  => (e.target.style.borderColor = 'var(--border-2)')}
          />
          <button
            className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 cursor-pointer border-none transition-transform duration-150 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, var(--accent) 0%, #7C3AED 100%)',
              boxShadow: '0 3px 12px rgba(139,92,246,.45)',
            }}
            aria-label="Send"
          >
            <SendIcon />
          </button>
        </div>
      </div>
    </>
  )
}
