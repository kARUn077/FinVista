import { useMemo } from 'react'

export default function InsightsSection({ transactions }) {
  const insights = useMemo(() => {
    const expensesByCategory = {}
    const monthlyData = {}

    transactions.forEach(t => {
      const date = new Date(t.date)
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`

      if (t.type === 'expense') {
        expensesByCategory[t.category] = (expensesByCategory[t.category] || 0) + t.amount

        if (!monthlyData[monthKey]) {
          monthlyData[monthKey] = { income: 0, expense: 0 }
        }
        monthlyData[monthKey].expense += t.amount
      } else {
        if (!monthlyData[monthKey]) {
          monthlyData[monthKey] = { income: 0, expense: 0 }
        }
        monthlyData[monthKey].income += t.amount
      }
    })

    // Find highest spending category
    let highestCategory = 'N/A'
    let highestAmount = 0
    Object.entries(expensesByCategory).forEach(([cat, amount]) => {
      if (amount > highestAmount) {
        highestAmount = amount
        highestCategory = cat
      }
    })

    // Get last two months comparison
    const sortedMonths = Object.keys(monthlyData).sort()
    const currentMonth = sortedMonths[sortedMonths.length - 1]
    const previousMonth = sortedMonths[sortedMonths.length - 2]

    const currentMonthExpense = currentMonth ? monthlyData[currentMonth].expense : 0
    const previousMonthExpense = previousMonth ? monthlyData[previousMonth].expense : 0
    const expenseChange = previousMonthExpense > 0
      ? Math.round(((currentMonthExpense - previousMonthExpense) / previousMonthExpense) * 100)
      : 0

    const avgTransactionSize = transactions.length > 0
      ? transactions.reduce((sum, t) => sum + t.amount, 0) / transactions.length
      : 0

    return {
      highestCategory,
      highestAmount,
      currentMonthExpense,
      expenseChange,
      avgTransactionSize,
      totalTransactions: transactions.length,
    }
  }, [transactions])

  const InsightCard = ({ icon, title, value, subtitle, color = 'blue' }) => {
    const colorClasses = {
      blue: 'border-l-4 border-blue-500 bg-blue-900/20',
      green: 'border-l-4 border-green-500 bg-green-900/20',
      red: 'border-l-4 border-red-500 bg-red-900/20',
      purple: 'border-l-4 border-purple-500 bg-purple-900/20',
    }

    return (
      <div className={`${colorClasses[color]} p-5 rounded-lg backdrop-blur-sm border border-white/10`}>
        <div className="flex items-start gap-3">
          <span className="text-2xl">{icon}</span>
          <div className="flex-1">
            <p className="text-sm font-medium text-white/70 uppercase tracking-wide">{title}</p>
            <p className="text-2xl font-bold mt-1 text-white">{value}</p>
            {subtitle && <p className="text-xs text-white/60 mt-1">{subtitle}</p>}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mt-8">
      <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-6">💡 Financial Insights</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <InsightCard
          icon="🏆"
          title="Highest Spending"
          value={insights.highestCategory}
          subtitle={`$${insights.highestAmount.toLocaleString()}`}
          color="red"
        />
        
        <InsightCard
          icon="📊"
          title="This Month's Spending"
          value={`$${insights.currentMonthExpense.toLocaleString()}`}
          subtitle={insights.expenseChange !== 0 && `${insights.expenseChange > 0 ? '↑' : '↓'} ${Math.abs(insights.expenseChange)}% from last month`}
          color="purple"
        />
        
        <InsightCard
          icon="💵"
          title="Average Transaction"
          value={`$${insights.avgTransactionSize.toFixed(2)}`}
          subtitle={`From ${insights.totalTransactions} transactions`}
          color="green"
        />
        
        <InsightCard
          icon="📈"
          title="Total Transactions"
          value={insights.totalTransactions}
          color="blue"
        />
      </div>
    </div>
  )
}
