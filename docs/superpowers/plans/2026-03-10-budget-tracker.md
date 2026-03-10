# Budget Tracker Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page expense tracker web app in React + TanStack Start matching the dark OLED fintech design from `expense-tracker.html`.

**Architecture:** Single route at `/` owns `drawerOpen` boolean state and composes all components. All components live in `app/components/`, receive typed props from `app/data/mock.ts`, and contain no data-fetching logic. Drawer drag-to-dismiss is implemented with the Pointer Events API.

**Tech Stack:** TanStack Start, React 19, TypeScript (strict), Tailwind CSS v4, CSS custom properties for design tokens, Pointer Events API (no gesture libraries).

**Reference:** `docs/superpowers/specs/2026-03-10-budget-tracker-design.md` and `/Users/privat/expense-tracker.html`

---

## Chunk 1: Scaffold & Foundation

### Task 1: Scaffold TanStack Start project

**Files:**
- Create: `/Users/privat/Documents/privat/budget-tracker/` (project root)

- [ ] **Step 1: Navigate to parent and scaffold**

```bash
cd /Users/privat/Documents/privat
npx create-tsrouter-app@latest budget-tracker --framework react --target start --tailwind --package-manager npm
cd budget-tracker
```

If the `--target start` flag is not recognised, run without it and select "TanStack Start" from the interactive prompt.

- [ ] **Step 2: Install dependencies and verify dev server starts**

```bash
npm install
npm run dev
```

Expected: dev server running at `http://localhost:3000` with a default TanStack Start page.

- [ ] **Step 3: Verify project structure**

```bash
ls app/routes/
```

Expected output contains `__root.tsx` and `index.tsx`.

- [ ] **Step 4: Commit baseline**

```bash
git add -A
git commit -m "chore: scaffold TanStack Start project"
```

---

### Task 2: Design tokens + global styles

**Files:**
- Create: `app/styles/tokens.css`
- Modify: `app/routes/__root.tsx`
- Modify: `app/styles/app.css` (or equivalent global CSS entry already created by scaffold)

- [ ] **Step 1: Create `app/styles/tokens.css`**

```css
/* app/styles/tokens.css */
:root {
  --bg:           #0F172A;
  --surface:      #1A2440;
  --card:         #1C2539;
  --card-hi:      #242F48;
  --card-hi2:     #2A3656;

  --primary:      #F59E0B;
  --primary-dim:  rgba(245, 158, 11, 0.14);
  --primary-glow: rgba(245, 158, 11, 0.30);

  --accent:       #8B5CF6;
  --accent-dim:   rgba(139, 92, 246, 0.14);

  --success:      #10B981;
  --success-dim:  rgba(16, 185, 129, 0.14);

  --danger:       #EF4444;
  --danger-dim:   rgba(239, 68, 68, 0.14);

  --text:         #F1F5F9;
  --text-2:       #94A3B8;
  --text-3:       #64748B;

  --border:       rgba(255, 255, 255, 0.07);
  --border-2:     rgba(255, 255, 255, 0.12);

  --radius-sm:    10px;
  --radius:       16px;
  --radius-lg:    22px;
  --radius-xl:    28px;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: 'Inter', system-ui, sans-serif;
  background: var(--bg);
  color: var(--text);
  -webkit-font-smoothing: antialiased;
}

/* Drawer slide-up */
@keyframes drawerUp {
  from { transform: translateY(100%); }
  to   { transform: translateY(0); }
}

/* Toast slide-in */
@keyframes slideUp {
  from { opacity: 0; transform: translateY(18px) scale(0.96); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}

/* FAB pulse ring */
@keyframes pulse {
  0%   { transform: scale(1);   opacity: 1; }
  100% { transform: scale(1.9); opacity: 0; }
}
```

- [ ] **Step 2: Import tokens in the global CSS**

Find the global CSS file created by the scaffold (usually `app/styles/app.css` or similar — check what `__root.tsx` imports). Add at the very top:

```css
@import './tokens.css';
```

- [ ] **Step 3: Update `app/routes/__root.tsx` to load Inter font**

Open `__root.tsx` and add a `<link>` to the `<head>` via TanStack Start's `Meta` / `Scripts` pattern:

```tsx
// app/routes/__root.tsx
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
  ScrollRestoration,
} from '@tanstack/react-router'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Budget Tracker' },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap',
      },
    ],
  }),
  component: RootComponent,
})

function RootComponent() {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <Outlet />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}
```

> Note: If the scaffold already has a root file, merge these additions into it rather than replacing it wholesale.

- [ ] **Step 4: Verify font loads**

```bash
npm run dev
```

Open `http://localhost:3000` — body text should render in Inter.

- [ ] **Step 5: Commit**

```bash
git add app/styles/tokens.css app/routes/__root.tsx
git commit -m "chore: add design tokens and Inter font"
```

---

### Task 3: Mock data

**Files:**
- Create: `app/data/mock.ts`

- [ ] **Step 1: Create `app/data/mock.ts`**

```ts
// app/data/mock.ts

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

export const suggestions = [
  '☕ Coffee $4.50',
  '🚗 Uber $12',
  '💰 Income $500',
  '🍕 Dinner $28',
  '🛒 Groceries $80',
]
```

- [ ] **Step 2: Commit**

```bash
git add app/data/mock.ts
git commit -m "feat: add mock data and TypeScript types"
```

---

## Chunk 2: Static Top Components

### Task 4: StatusBar

**Files:**
- Create: `app/components/StatusBar.tsx`

- [ ] **Step 1: Create component**

```tsx
// app/components/StatusBar.tsx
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
```

- [ ] **Step 2: Commit**

```bash
git add app/components/StatusBar.tsx
git commit -m "feat: add StatusBar component"
```

---

### Task 5: AppHeader

**Files:**
- Create: `app/components/AppHeader.tsx`

- [ ] **Step 1: Create component**

```tsx
// app/components/AppHeader.tsx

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
        {/* Avatar */}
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

      {/* Notification button */}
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
```

- [ ] **Step 2: Commit**

```bash
git add app/components/AppHeader.tsx
git commit -m "feat: add AppHeader component"
```

---

### Task 6: HeroCard

**Files:**
- Create: `app/components/HeroCard.tsx`

- [ ] **Step 1: Create component**

```tsx
// app/components/HeroCard.tsx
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
```

- [ ] **Step 2: Commit**

```bash
git add app/components/HeroCard.tsx
git commit -m "feat: add HeroCard component with sparkline"
```

---

### Task 7: MonthBars

**Files:**
- Create: `app/components/MonthBars.tsx`

- [ ] **Step 1: Create component**

```tsx
// app/components/MonthBars.tsx
import type { MonthData } from '../data/mock'

type Props = { data: MonthData[] }

function ChevronUpIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" stroke="currentColor" fill="none"
      strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="18 15 12 9 6 15" />
    </svg>
  )
}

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
          <ChevronUpIcon />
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
              className="text-[10px] font-medium"
              style={{ color: m.isCurrent ? 'var(--primary)' : 'var(--text-3)', fontWeight: m.isCurrent ? 700 : 500 }}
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
```

- [ ] **Step 2: Commit**

```bash
git add app/components/MonthBars.tsx
git commit -m "feat: add MonthBars component"
```

---

### Task 8: BudgetCard

**Files:**
- Create: `app/components/BudgetCard.tsx`

- [ ] **Step 1: Create component**

```tsx
// app/components/BudgetCard.tsx
type Props = { used: number; total: number }

function fmt(n: number) {
  return n.toLocaleString('en-US')
}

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
          Spent <strong style={{ color: 'var(--text)', fontWeight: 600 }}>${fmt(used)}</strong>
        </span>
        <span>
          Budget <strong style={{ color: 'var(--text)', fontWeight: 600 }}>${fmt(total)}</strong>
        </span>
      </div>

      {/* Track */}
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
```

- [ ] **Step 2: Commit**

```bash
git add app/components/BudgetCard.tsx
git commit -m "feat: add BudgetCard component"
```

---

### Task 9: ExpenseCard

**Files:**
- Create: `app/components/ExpenseCard.tsx`

- [ ] **Step 1: Create component**

```tsx
// app/components/ExpenseCard.tsx
import type { Expense } from '../data/mock'

type Props = { expense: Expense }

const CATEGORY_EMOJI: Record<string, string> = {
  food:      '🍔',
  transport: '🚗',
  shopping:  '🛍️',
  coffee:    '☕',
  health:    '💊',
}

const CATEGORY_BG: Record<string, string> = {
  food:      'rgba(249,115,22,0.15)',
  transport: 'rgba(59,130,246,0.15)',
  shopping:  'rgba(139,92,246,0.15)',
  coffee:    'rgba(161,98,7,0.15)',
  health:    'rgba(16,185,129,0.15)',
}

const CATEGORY_LABEL: Record<string, string> = {
  food:      'Food',
  transport: 'Transport',
  shopping:  'Shopping',
  coffee:    'Coffee',
  health:    'Health',
}

export function ExpenseCard({ expense }: Props) {
  const sub = [CATEGORY_LABEL[expense.category], expense.time].filter(Boolean).join(' · ')

  return (
    <div
      className="flex items-center gap-[13px] rounded-[16px] p-[13px_15px] cursor-pointer transition-colors duration-150"
      style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--card-hi)')}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--card)')}
    >
      {/* Category icon */}
      <div
        className="w-[42px] h-[42px] rounded-[13px] flex items-center justify-center text-[19px] flex-shrink-0"
        style={{ background: CATEGORY_BG[expense.category] }}
      >
        {CATEGORY_EMOJI[expense.category]}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div
          className="text-[14px] font-semibold truncate mb-[3px]"
          style={{ color: 'var(--text)' }}
        >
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

      {/* Amount + date */}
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
```

- [ ] **Step 2: Commit**

```bash
git add app/components/ExpenseCard.tsx
git commit -m "feat: add ExpenseCard component"
```

---

## Chunk 3: Navigation, FAB & Toasts

### Task 10: BottomNav

**Files:**
- Create: `app/components/BottomNav.tsx`

- [ ] **Step 1: Create component**

```tsx
// app/components/BottomNav.tsx

type Tab = 'home' | 'analytics' | 'wallet' | 'profile'
type Props = { active: Tab }

function HomeIcon()      { return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg> }
function AnalyticsIcon() { return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg> }
function WalletIcon()    { return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg> }
function ProfileIcon()   { return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 20v-1a8 8 0 0 1 16 0v1"/></svg> }

const TABS: { id: Tab; label: string; Icon: () => JSX.Element }[] = [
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
```

- [ ] **Step 2: Commit**

```bash
git add app/components/BottomNav.tsx
git commit -m "feat: add BottomNav component"
```

---

### Task 11: ChatFab

**Files:**
- Create: `app/components/ChatFab.tsx`

- [ ] **Step 1: Create component**

```tsx
// app/components/ChatFab.tsx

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
          animation: 'pulse 2.4s ease-out infinite',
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
```

- [ ] **Step 2: Commit**

```bash
git add app/components/ChatFab.tsx
git commit -m "feat: add ChatFab component"
```

---

### Task 12: ToastCard

**Files:**
- Create: `app/components/ToastCard.tsx`

- [ ] **Step 1: Create component**

```tsx
// app/components/ToastCard.tsx
import type { ToastEntry } from '../data/mock'

type Props = { entry: ToastEntry; delay?: number }

export function ToastCard({ entry, delay = 0 }: Props) {
  const isIncome = entry.type === 'income'

  return (
    <div
      className="flex items-center gap-3 rounded-[16px] p-[12px_14px]"
      style={{
        background: 'var(--card-hi2)',
        border: '1px solid rgba(139,92,246,0.25)',
        boxShadow: '0 8px 24px rgba(0,0,0,0.45)',
        animation: `slideUp 0.35s cubic-bezier(0.34,1.56,0.64,1) ${delay}ms both`,
      }}
    >
      <span
        className="text-[10px] font-bold tracking-[.06em] uppercase rounded-[6px] px-[7px] py-[2px] flex-shrink-0"
        style={{
          color: isIncome ? 'var(--success)' : 'var(--accent)',
          background: isIncome ? 'var(--success-dim)' : 'var(--accent-dim)',
        }}
      >
        {entry.type}
      </span>

      <div className="flex-1 min-w-0">
        <div className="text-[13px] font-semibold truncate" style={{ color: 'var(--text)' }}>
          {entry.name}
        </div>
        <div className="text-[11px]" style={{ color: 'var(--text-2)' }}>
          {entry.meta}
        </div>
      </div>

      <span
        className="text-[14px] font-bold flex-shrink-0"
        style={{
          color: isIncome ? 'var(--success)' : 'var(--danger)',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {isIncome ? '+' : '−'}${entry.amount.toFixed(2)}
      </span>
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add app/components/ToastCard.tsx
git commit -m "feat: add ToastCard component"
```

---

## Chunk 4: ChatDrawer

### Task 13: ChatDrawer with drag-to-dismiss

**Files:**
- Create: `app/components/ChatDrawer.tsx`

This is the most interactive component. It handles:
- Slide-up animation on open
- Pointer-event-based drag-to-dismiss
- Backdrop click to close

- [ ] **Step 1: Create component**

```tsx
// app/components/ChatDrawer.tsx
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
    // Only start drag from the handle area or the drawer header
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
      // Reset transform after close so re-open animation works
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
        {/* Drag handle */}
        <div
          className="cursor-grab active:cursor-grabbing"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
        >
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
        <div className="flex gap-2 px-5 pb-3 overflow-x-auto flex-shrink-0" style={{ scrollbarWidth: 'none' }}>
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
        <div className="flex-1 overflow-y-auto px-5 py-1.5 flex flex-col gap-2.5" style={{ scrollbarWidth: 'none' }}>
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
```

- [ ] **Step 2: Verify drag-to-dismiss logic mentally**

Confirm:
- `onPointerDown` records `startY`, disables CSS transition
- `onPointerMove` applies `translateY(delta)` only when delta > 0 (downward drag)
- `onPointerUp` closes if delta ≥ 80, otherwise springs back by restoring empty transform
- Close button calls `e.stopPropagation()` before `onClose()` so it doesn't also trigger the drag handler

- [ ] **Step 3: Commit**

```bash
git add app/components/ChatDrawer.tsx
git commit -m "feat: add ChatDrawer with drag-to-dismiss and backdrop click"
```

---

## Chunk 5: Page Composition

### Task 14: Wire up index.tsx

**Files:**
- Modify: `app/routes/index.tsx`

- [ ] **Step 1: Replace default index content**

```tsx
// app/routes/index.tsx
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

import { StatusBar }  from '../components/StatusBar'
import { AppHeader }  from '../components/AppHeader'
import { HeroCard }   from '../components/HeroCard'
import { MonthBars }  from '../components/MonthBars'
import { BudgetCard } from '../components/BudgetCard'
import { ExpenseCard } from '../components/ExpenseCard'
import { BottomNav }  from '../components/BottomNav'
import { ChatFab }    from '../components/ChatFab'
import { ChatDrawer } from '../components/ChatDrawer'

import {
  stats,
  expenses,
  monthlyData,
  toasts,
  initialMessages,
  suggestions,
} from '../data/mock'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <div
      className="relative overflow-hidden"
      style={{
        width: '100%',
        minHeight: '100dvh',
        maxWidth: 430,
        margin: '0 auto',
        background: 'var(--bg)',
      }}
    >
      {/* Scrollable content */}
      <div
        className="pb-20 overflow-y-auto"
        style={{
          height: '100dvh',
          scrollbarWidth: 'none',
          filter: drawerOpen ? 'blur(1px)' : 'none',
          transition: 'filter 0.2s ease',
          pointerEvents: drawerOpen ? 'none' : 'auto',
        }}
      >
        <StatusBar />
        <AppHeader />
        <HeroCard
          stats={{
            balance:      stats.balance,
            income:       stats.income,
            spent:        stats.spent,
            vsLastMonth:  stats.vsLastMonth,
          }}
        />
        <MonthBars data={monthlyData} />
        <BudgetCard used={stats.budgetUsed} total={stats.budgetTotal} />

        {/* Section header */}
        <div className="flex justify-between items-center px-[22px] pb-3">
          <span className="text-[15px] font-bold" style={{ color: 'var(--text)' }}>
            Recent Expenses
          </span>
          <span className="text-[12px] font-medium cursor-pointer" style={{ color: 'var(--primary)' }}>
            See all →
          </span>
        </div>

        <div className="flex flex-col gap-2 px-[18px]">
          {expenses.map((expense) => (
            <ExpenseCard key={expense.id} expense={expense} />
          ))}
        </div>
      </div>

      {/* Fixed bottom elements (always on top of scroll) */}
      <BottomNav active="home" />

      {!drawerOpen && (
        <ChatFab onClick={() => setDrawerOpen(true)} />
      )}

      <ChatDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        messages={initialMessages}
        toasts={toasts}
        suggestions={suggestions}
      />
    </div>
  )
}
```

- [ ] **Step 2: Start dev server and verify**

```bash
npm run dev
```

Verify:
- Dashboard renders with all sections visible
- Clicking the FAB opens the drawer with backdrop and toasts
- Clicking the backdrop closes the drawer
- Dragging the drawer down ≥ 80px closes it; less than 80px springs back
- Drawer close button works independently of drag

- [ ] **Step 3: Check mobile viewport (375px)**

Open browser DevTools, set device to iPhone 14 / 375px wide. Verify:
- No horizontal overflow
- Bottom nav does not obscure last expense card
- Toasts stack correctly above drawer

- [ ] **Step 4: Commit**

```bash
git add app/routes/index.tsx
git commit -m "feat: compose dashboard page with drawer state"
```

---

### Task 15: Final polish

**Files:**
- Modify: `app/styles/tokens.css` (if any scrollbar or edge fixes needed)

- [ ] **Step 1: Hide scrollbars globally**

Add to `app/styles/tokens.css` (or the global CSS):

```css
::-webkit-scrollbar { display: none; }
```

- [ ] **Step 2: Verify animation timing**

With drawer open, drag slightly down and release — confirm spring-back feels natural. If not, adjust `cubic-bezier` in the `transition` style on the drawer div.

- [ ] **Step 3: Final commit**

```bash
git add -A
git commit -m "chore: final polish — scrollbars and animation tweaks"
```

---

## Summary

| Chunk | Tasks | Deliverable |
|---|---|---|
| 1 | 1–3 | Scaffolded project, tokens, mock data |
| 2 | 4–9 | All static dashboard components |
| 3 | 10–12 | Nav, FAB, toast card |
| 4 | 13 | Chat drawer with full interactivity |
| 5 | 14–15 | Composed page, verified end-to-end |
