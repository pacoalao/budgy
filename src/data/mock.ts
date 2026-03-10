// src/data/mock.ts

export type Category = 'food' | 'transport' | 'shopping' | 'coffee' | 'health'

export type Expense = {
  id: string
  name: string
  category: Category
  amount: number   // negative, e.g. -12.40
  date: string     // display string, e.g. "Mar 10"
  time: string     // e.g. "1:24 PM"
}

export type MonthData = {
  month: string
  value: number
  heightPct: number   // bar height as % 0–100
  isCurrent: boolean
}

export type ChatMsg = {
  id: string
  role: 'bot' | 'user'
  text: string
}

export type ToastEntry = {
  id: string
  type: 'expense' | 'income'
  name: string
  amount: number    // always positive; sign applied by component
  meta: string      // display string e.g. "Just added · Mar 10"
}

export type Stats = {
  balance: number
  income: number
  spent: number
  vsLastMonth: number   // positive % = improvement (saved more)
  budgetUsed: number
  budgetTotal: number
}

// ─── Data ────────────────────────────────────────────

export const stats: Stats = {
  balance: 4280.50,
  income: 6200,
  spent: 1919,
  vsLastMonth: 12,
  budgetUsed: 2340,
  budgetTotal: 3500,
}

export const expenses: Expense[] = [
  {
    id: '1',
    name: "McDonald's",
    category: 'food',
    amount: -12.40,
    date: 'Mar 10',
    time: '1:24 PM',
  },
  {
    id: '2',
    name: 'Uber Ride',
    category: 'transport',
    amount: -8.20,
    date: 'Mar 10',
    time: '10:05 AM',
  },
  {
    id: '3',
    name: 'Amazon Order',
    category: 'shopping',
    amount: -45.00,
    date: 'Mar 9',
    time: '',
  },
  {
    id: '4',
    name: 'Starbucks',
    category: 'coffee',
    amount: -5.60,
    date: 'Mar 9',
    time: '',
  },
  {
    id: '5',
    name: 'CVS Pharmacy',
    category: 'health',
    amount: -22.00,
    date: 'Mar 8',
    time: '',
  },
]

export const monthlyData: MonthData[] = [
  { month: 'Nov', value: 2100, heightPct: 62, isCurrent: false },
  { month: 'Dec', value: 2500, heightPct: 71, isCurrent: false },
  { month: 'Jan', value: 2800, heightPct: 80, isCurrent: false },
  { month: 'Feb', value: 3200, heightPct: 90, isCurrent: false },
  { month: 'Mar', value: 1919, heightPct: 55, isCurrent: true  },
]

export const toasts: ToastEntry[] = [
  {
    id: 't1',
    type: 'income',
    name: 'Freelance payment',
    amount: 850.00,
    meta: 'Just added · Mar 10',
  },
  {
    id: 't2',
    type: 'expense',
    name: 'Pizza Hut dinner',
    amount: 24.60,
    meta: 'Just added · Mar 10',
  },
  {
    id: 't3',
    type: 'expense',
    name: 'Gas station',
    amount: 58.00,
    meta: 'Just added · Mar 10',
  },
]

export const initialMessages: ChatMsg[] = [
  {
    id: 'm1',
    role: 'bot',
    text: "Hi Alex! Tell me what you spent or earned and I'll log it instantly.",
  },
  {
    id: 'm2',
    role: 'user',
    text: 'Add Pizza Hut dinner for $24.60',
  },
  {
    id: 'm3',
    role: 'bot',
    text: 'Done! Added Pizza Hut dinner −$24.60 to Food & Dining ✓',
  },
  {
    id: 'm4',
    role: 'user',
    text: 'Freelance payment income $850',
  },
  {
    id: 'm5',
    role: 'bot',
    text: 'Logged! Freelance payment +$850.00 added as income ✓',
  },
]

export const suggestions: string[] = [
  '☕ Coffee $4.50',
  '🚗 Uber $12',
  '💰 Income $500',
  '🍕 Dinner $28',
  '🛒 Groceries $80',
]
