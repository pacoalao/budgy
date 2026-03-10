// src/components/ExpenseCard.tsx
import type { Category, Expense } from '../data/mock'

type Props = { expense: Expense }

const CATEGORY_EMOJI: Record<Category, string> = {
  food:      '🍔',
  transport: '🚗',
  shopping:  '🛍️',
  coffee:    '☕',
  health:    '💊',
}

const CATEGORY_BG: Record<Category, string> = {
  food:      'rgba(249,115,22,0.15)',
  transport: 'rgba(59,130,246,0.15)',
  shopping:  'rgba(139,92,246,0.15)',
  coffee:    'rgba(161,98,7,0.15)',
  health:    'rgba(16,185,129,0.15)',
}

const CATEGORY_LABEL: Record<Category, string> = {
  food:      'Food',
  transport: 'Transport',
  shopping:  'Shopping',
  coffee:    'Coffee',
  health:    'Health',
}

export function ExpenseCard({ expense }: Props) {
  return (
    <div
      className="flex items-center gap-[13px] rounded-[16px] p-[13px_15px] cursor-pointer transition-colors duration-150"
      style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--card-hi)')}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--card)')}
    >
      <div
        className="w-[42px] h-[42px] rounded-[13px] flex items-center justify-center text-[19px] flex-shrink-0"
        style={{ background: CATEGORY_BG[expense.category] }}
      >
        {CATEGORY_EMOJI[expense.category]}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[14px] font-semibold truncate mb-[3px]" style={{ color: 'var(--text)' }}>
          {expense.name}
        </div>
        <div className="text-[11px] flex items-center gap-[6px]" style={{ color: 'var(--text-2)' }}>
          <span
            className="rounded-[6px] px-[6px] py-[1px] text-[10px] font-medium"
            style={{ background: 'var(--card-hi)', color: 'var(--text-3)' }}
          >
            {CATEGORY_LABEL[expense.category]}
          </span>
          {expense.time && <span>{expense.time}</span>}
        </div>
      </div>
      <div className="text-right flex-shrink-0">
        <div
          className="text-[14px] font-bold mb-[3px]"
          style={{ color: 'var(--danger)', fontVariantNumeric: 'tabular-nums' }}
        >
          {expense.amount.toFixed(2)}
        </div>
        <div className="text-[11px]" style={{ color: 'var(--text-3)' }}>
          {expense.date}
        </div>
      </div>
    </div>
  )
}
