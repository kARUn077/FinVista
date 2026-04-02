import { useMemo } from 'react'
import BalanceTrendChart from './BalanceTrendChart'
import SpendingBreakdownChart from './SpendingBreakdownChart'

export default function Dashboard({ stats, transactions }) {
  // Calculate data for charts
  const dailyBalance = useMemo(() => {
    const byDate = {}
    let runningBalance = 0

    transactions.forEach(t => {
      if (!byDate[t.date]) {
        byDate[t.date] = 0
      }
      const amount = t.type === 'income' ? t.amount : -t.amount
      runningBalance += amount
      byDate[t.date] = runningBalance
    })

    return Object.entries(byDate)
      .sort(([dateA], [dateB]) => new Date(dateA) - new Date(dateB))
      .map(([date, balance]) => ({ date, balance }))
  }, [transactions])

  const spendingByCategory = useMemo(() => {
    const categoryTotals = {}
    
    transactions.forEach(t => {
      if (t.type === 'expense') {
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount
      }
    })

    return Object.entries(categoryTotals).map(([category, amount]) => ({
      category,
      amount
    }))
  }, [transactions])

  const StatCard = ({ title, amount, icon, color, gradient }) => (
    <div className={`bg-gradient-to-br ${gradient} rounded-2xl shadow-2xl p-6 border border-white/20 hover:shadow-3xl transition-all duration-300 backdrop-blur-sm transform hover:scale-105`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-white/70 text-sm font-medium uppercase tracking-wider">{title}</p>
          <p className={`text-4xl font-bold mt-3 ${color} drop-shadow-lg`}>
            ${amount.toLocaleString()}
          </p>
        </div>
        <div className={`text-5xl opacity-80`}>
          {icon}
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Total Balance" 
          amount={stats.totalBalance}
          icon="💰"
          color="text-emerald-300"
          gradient="from-emerald-600/40 via-emerald-700/40 to-teal-800/40"
        />
        <StatCard 
          title="Total Income" 
          amount={stats.income}
          icon="📈"
          color="text-blue-300"
          gradient="from-blue-600/40 via-blue-700/40 to-cyan-800/40"
        />
        <StatCard 
          title="Total Expenses" 
          amount={stats.expenses}
          icon="📉"
          color="text-red-300"
          gradient="from-red-600/40 via-red-700/40 to-pink-800/40"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl shadow-2xl p-6 border border-white/10 backdrop-blur-sm">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">💹 Balance Trend</h2>
          {dailyBalance.length > 0 ? (
            <BalanceTrendChart data={dailyBalance} />
          ) : (
            <p className="text-white/50 text-center py-8">No data available</p>
          )}
        </div>

        <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl shadow-2xl p-6 border border-white/10 backdrop-blur-sm">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">🥧 Spending Breakdown</h2>
          {spendingByCategory.length > 0 ? (
            <SpendingBreakdownChart data={spendingByCategory} />
          ) : (
            <p className="text-white/50 text-center py-8">No expenses recorded</p>
          )}
        </div>
      </div>
    </div>
  )
}
