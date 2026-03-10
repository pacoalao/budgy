// src/routes/index.tsx
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

import { StatusBar }   from '../components/StatusBar'
import { AppHeader }   from '../components/AppHeader'
import { HeroCard }    from '../components/HeroCard'
import { MonthBars }   from '../components/MonthBars'
import { BudgetCard }  from '../components/BudgetCard'
import { ExpenseCard } from '../components/ExpenseCard'
import { BottomNav }   from '../components/BottomNav'
import { ChatFab }     from '../components/ChatFab'
import { ChatDrawer }  from '../components/ChatDrawer'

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
        className="overflow-y-auto"
        style={{
          height: '100dvh',
          paddingBottom: 80,
          filter: drawerOpen ? 'blur(1px)' : 'none',
          transition: 'filter 0.2s ease',
          pointerEvents: drawerOpen ? 'none' : 'auto',
        }}
      >
        <StatusBar />
        <AppHeader />
        <HeroCard
          stats={{
            balance:     stats.balance,
            income:      stats.income,
            spent:       stats.spent,
            vsLastMonth: stats.vsLastMonth,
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

      {/* Fixed bottom nav */}
      <BottomNav active="home" />

      {/* FAB — hidden when drawer is open */}
      {!drawerOpen && (
        <ChatFab onClick={() => setDrawerOpen(true)} />
      )}

      {/* Chat drawer */}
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
