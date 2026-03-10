# Budget Tracker — Design Spec
**Date:** 2026-03-10

## Overview

A single-page React + TanStack Start web app that implements the expense tracker UI designed in `expense-tracker.html`. Static mock data only. All components are reusable and self-contained in `src/components/`.

---

## Tech Stack

- **Framework:** TanStack Start (React, file-based routing)
- **Styling:** Tailwind CSS + CSS custom properties (`tokens.css`) for design tokens
- **Animations:** CSS keyframes only (no animation libraries)
- **Data:** Static mock data in `src/data/mock.ts`
- **No shadcn/ui** — custom design system matching the dark OLED fintech palette

---

## File Structure

```
src/
├── routes/
│   ├── __root.tsx          # Root layout — fonts, global styles, token import
│   └── index.tsx           # Single page — composes all components, owns state
├── components/
│   ├── StatusBar.tsx
│   ├── AppHeader.tsx
│   ├── HeroCard.tsx        # Balance card with sparkline SVG
│   ├── MonthBars.tsx       # 5-month spend comparison bar chart
│   ├── BudgetCard.tsx      # Monthly budget progress bar
│   ├── ExpenseCard.tsx     # Single expense row (reusable)
│   ├── BottomNav.tsx       # 4-item bottom navigation bar
│   ├── ChatFab.tsx         # Floating action button with pulse ring
│   ├── ChatDrawer.tsx      # Bottom sheet drawer with chips, messages, input
│   └── ToastCard.tsx       # Expense/income toast card above drawer
├── data/
│   └── mock.ts             # All static mock data + TypeScript types
└── styles/
    └── tokens.css          # CSS custom properties (colors, radii, shadows)
```

---

## Data Model

All types and mock data live in `src/data/mock.ts`.

```ts
type Category   = 'food' | 'transport' | 'shopping' | 'coffee' | 'health'

type Expense = {
  id: string
  name: string
  category: Category
  amount: number   // negative number, e.g. -12.40
  date: string     // display string, e.g. "Mar 10"
  time?: string    // e.g. "1:24 PM"
}

type MonthData = {
  month: string    // e.g. "Nov"
  value: number    // display value, e.g. 2100
  isCurrent: boolean
}

type ChatMsg = {
  id: string
  role: 'bot' | 'user'
  text: string
}

type ToastEntry = {
  id: string
  type: 'expense' | 'income'
  name: string
  amount: number   // positive, sign inferred from type
}

// Named exports
export const expenses: Expense[]        // 5 entries
export const monthlyData: MonthData[]   // 5 months Nov–Mar
export const toasts: ToastEntry[]       // 3 pre-populated (screen 2)
export const initialMessages: ChatMsg[] // bot greeting + demo exchange
export const stats: {
  balance: number
  income: number
  spent: number
  vsLastMonth: number     // percentage, e.g. 12
  budgetUsed: number
  budgetTotal: number
}
```

---

## Component Contracts

| Component | Props |
|---|---|
| `StatusBar` | none |
| `AppHeader` | none |
| `HeroCard` | `balance`, `income`, `spent`, `vsLastMonth: number` |
| `MonthBars` | `data: MonthData[]` |
| `BudgetCard` | `used: number`, `total: number` |
| `ExpenseCard` | `expense: Expense` |
| `BottomNav` | `active: 'home' \| 'analytics' \| 'wallet' \| 'profile'` |
| `ChatFab` | `onClick: () => void` |
| `ChatDrawer` | `open: boolean`, `onClose: () => void`, `messages: ChatMsg[]`, `toasts: ToastEntry[]` |
| `ToastCard` | `entry: ToastEntry` |

---

## State

All runtime state lives in `src/routes/index.tsx`:

```ts
const [drawerOpen, setDrawerOpen] = useState(false)
```

---

## Interactions

### Drawer open/close
- `ChatFab` clicked → `setDrawerOpen(true)`
- Close button clicked → `setDrawerOpen(false)`
- Backdrop clicked → `setDrawerOpen(false)`

### Drag-to-dismiss
Implemented with the Pointer Events API directly on the drawer element — no external gesture library.

1. `onPointerDown` — record `startY`
2. `onPointerMove` — compute `delta = currentY - startY`; if delta > 0, apply `transform: translateY(${delta}px)` live (CSS transition disabled during drag)
3. `onPointerUp`:
   - if delta ≥ 80px → `setDrawerOpen(false)`, reset transform
   - if delta < 80px → remove inline transform, CSS transition springs it back

### Background blur/dim
When `drawerOpen` is true, a full-screen backdrop div is rendered over the content (z-index layering). Background content gets a `blur(2px)` filter via a CSS class.

---

## Styling

- **Palette:** Dark OLED fintech — `#0F172A` background, `#F59E0B` primary (amber), `#8B5CF6` accent (purple), `#10B981` success, `#EF4444` danger
- **Design tokens:** CSS custom properties in `tokens.css`, referenced by Tailwind config via `var(--token-name)`
- **Animations:** CSS keyframes — drawer slide-up, toast slide-in, FAB pulse ring
- **Typography:** Inter (Google Fonts), loaded in `__root.tsx`
- **No emojis as structural icons** — category emojis are content (data), bottom nav uses inline SVG

---

## Screens

### Screen 1 — Dashboard (`drawerOpen = false`)
Status bar → App header → Hero balance card (sparkline) → Month bars → Budget card → Expense list (5 cards) → Bottom nav → ChatFab

### Screen 2 — Drawer open (`drawerOpen = true`)
Same background (blurred) → Backdrop overlay → Toast stack (3 cards above drawer) → ChatDrawer bottom sheet → Bottom nav (dimmed behind overlay)
