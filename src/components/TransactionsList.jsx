import { useState } from 'react'
import { CATEGORIES } from '../data/mockData'

export default function TransactionsList({
  transactions,
  stats,
  filterCategory,
  onFilterChange,
  filterType,
  onTypeFilterChange,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  onAddTransaction,
  userRole,
}) {
  const [showAddForm, setShowAddForm] = useState(false)
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    amount: '',
    category: 'Others',
    type: 'expense',
    description: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'amount' ? parseFloat(value) || '' : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.amount || formData.amount <= 0) {
      alert('Please enter a valid amount')
      return
    }

    const newTransaction = {
      id: Date.now(),
      ...formData
    }
    onAddTransaction(newTransaction)
    setFormData({
      date: new Date().toISOString().split('T')[0],
      amount: '',
      category: 'Others',
      type: 'expense',
      description: ''
    })
    setShowAddForm(false)
  }

  const getCategoryColor = (category) => {
    const colors = {
      'Groceries': 'bg-green-900/30 text-green-300 border border-green-500/30',
      'Entertainment': 'bg-purple-900/30 text-purple-300 border border-purple-500/30',
      'Transport': 'bg-blue-900/30 text-blue-300 border border-blue-500/30',
      'Utilities': 'bg-yellow-900/30 text-yellow-300 border border-yellow-500/30',
      'Healthcare': 'bg-red-900/30 text-red-300 border border-red-500/30',
      'Education': 'bg-indigo-900/30 text-indigo-300 border border-indigo-500/30',
      'Salary': 'bg-emerald-900/30 text-emerald-300 border border-emerald-500/30',
      'Freelance': 'bg-cyan-900/30 text-cyan-300 border border-cyan-500/30',
    }
    return colors[category] || 'bg-gray-900/30 text-gray-300 border border-gray-500/30'
  }

  const downloadFile = (content, fileName, mimeType) => {
    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const exportAsJson = () => {
    const payload = JSON.stringify(transactions, null, 2)
    downloadFile(payload, `transactions-${Date.now()}.json`, 'application/json')
  }

  const exportAsCsv = () => {
    const headers = ['id', 'date', 'amount', 'category', 'type', 'description']
    const rows = transactions.map((tx) => [
      tx.id,
      tx.date,
      tx.amount,
      tx.category,
      tx.type,
      `"${(tx.description || '').replace(/"/g, '""')}"`,
    ])

    const csv = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n')
    downloadFile(csv, `transactions-${Date.now()}.csv`, 'text/csv;charset=utf-8;')
  }

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-emerald-600/40 to-teal-800/40 rounded-2xl shadow-2xl p-6 border border-white/10 backdrop-blur-sm">
          <p className="text-white/70 text-sm uppercase tracking-wide">Balance</p>
          <p className="text-4xl font-bold text-emerald-300 mt-2 drop-shadow-lg">
            ${stats.totalBalance.toLocaleString()}
          </p>
        </div>
        <div className="bg-gradient-to-br from-blue-600/40 to-cyan-800/40 rounded-2xl shadow-2xl p-6 border border-white/10 backdrop-blur-sm">
          <p className="text-white/70 text-sm uppercase tracking-wide">Income</p>
          <p className="text-4xl font-bold text-blue-300 mt-2 drop-shadow-lg">
            ${stats.income.toLocaleString()}
          </p>
        </div>
        <div className="bg-gradient-to-br from-red-600/40 to-pink-800/40 rounded-2xl shadow-2xl p-6 border border-white/10 backdrop-blur-sm">
          <p className="text-white/70 text-sm uppercase tracking-wide">Expenses</p>
          <p className="text-4xl font-bold text-red-300 mt-2 drop-shadow-lg">
            ${stats.expenses.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Controls Section */}
        <div className="bg-gradient-to-r from-slate-800/50 to-slate-900/50 rounded-2xl shadow-2xl p-6 border border-white/10 backdrop-blur-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4 items-end">
          <div className="xl:col-span-2">
            <label className="block text-sm font-semibold text-white/80 mb-2 uppercase tracking-wide">
              🔎 Search
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by category, type, date, amount or note"
              className="w-full px-4 py-3 bg-slate-700/50 border border-white/20 text-white rounded-lg placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500 backdrop-blur-sm"
            />
          </div>

          <div>
              <label className="block text-sm font-semibold text-white/80 mb-2 uppercase tracking-wide">
                🔍 Filter by Category
            </label>
            <select
              value={filterCategory}
              onChange={(e) => onFilterChange(e.target.value)}
                className="px-4 py-3 bg-slate-700/50 border border-white/20 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm"
            >
                <option value="" className="bg-slate-800">All Categories</option>
              {CATEGORIES.map(cat => (
                  <option key={cat} value={cat} className="bg-slate-800">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-white/80 mb-2 uppercase tracking-wide">
              🧾 Type
            </label>
            <select
              value={filterType}
              onChange={(e) => onTypeFilterChange(e.target.value)}
              className="px-4 py-3 w-full bg-slate-700/50 border border-white/20 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm"
            >
              <option value="all" className="bg-slate-800">All Types</option>
              <option value="income" className="bg-slate-800">Income</option>
              <option value="expense" className="bg-slate-800">Expense</option>
            </select>
          </div>

          <div>
              <label className="block text-sm font-semibold text-white/80 mb-2 uppercase tracking-wide">
                📊 Sort by
            </label>
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
                className="px-4 py-3 bg-slate-700/50 border border-white/20 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm"
            >
                <option value="date" className="bg-slate-800">Date (Newest First)</option>
                <option value="amount" className="bg-slate-800">Amount (Highest First)</option>
            </select>
          </div>

          {userRole === 'admin' && (
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition font-semibold shadow-lg"
              >
                {showAddForm ? '❌ Cancel' : '✨ Add Transaction'}
              </button>
              <button
                onClick={exportAsCsv}
                className="px-4 py-3 bg-gradient-to-r from-cyan-600 to-sky-700 text-white rounded-lg hover:from-cyan-700 hover:to-sky-800 transition font-semibold shadow-lg"
              >
                ⬇ Export CSV
              </button>
              <button
                onClick={exportAsJson}
                className="px-4 py-3 bg-gradient-to-r from-indigo-600 to-blue-700 text-white rounded-lg hover:from-indigo-700 hover:to-blue-800 transition font-semibold shadow-lg"
              >
                ⬇ Export JSON
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Add Transaction Form */}
      {showAddForm && userRole === 'admin' && (
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl shadow-2xl p-6 border border-purple-500/30 backdrop-blur-sm">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">✨ Add New Transaction</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-1 uppercase">
                    📅 Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-slate-700/50 border border-white/20 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 backdrop-blur-sm"
                  required
                />
              </div>

              <div>
                  <label className="block text-sm font-medium text-white/80 mb-1 uppercase">
                    💰 Amount
                </label>
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  step="0.01"
                    className="w-full px-4 py-2 bg-slate-700/50 border border-white/20 text-white rounded-lg placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500 backdrop-blur-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-1 uppercase">
                  Type
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-slate-700/50 border border-white/20 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 backdrop-blur-sm"
                >
                  <option value="expense" className="bg-slate-800">Expense</option>
                  <option value="income" className="bg-slate-800">Income</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-1 uppercase">
                  Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-slate-700/50 border border-white/20 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 backdrop-blur-sm"
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat} className="bg-slate-800">
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/80 mb-1 uppercase">
                Description (Optional)
              </label>
              <input
                type="text"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Enter description"
                className="w-full px-4 py-2 bg-slate-700/50 border border-white/20 text-white rounded-lg placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500 backdrop-blur-sm"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg hover:from-emerald-700 hover:to-teal-700 transition font-semibold shadow-lg"
            >
              ✅ Add Transaction
            </button>
          </form>
        </div>
      )}

      {/* Transactions Table */}
      <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl shadow-2xl overflow-hidden border border-white/10 backdrop-blur-sm">
        {transactions.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-900/80 border-b border-white/10">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-bold text-white/80 uppercase tracking-wide">Date</th>
                  <th className="px-6 py-3 text-left text-sm font-bold text-white/80 uppercase tracking-wide">Category</th>
                  <th className="px-6 py-3 text-left text-sm font-bold text-white/80 uppercase tracking-wide">Description</th>
                  <th className="px-6 py-3 text-left text-sm font-bold text-white/80 uppercase tracking-wide">Type</th>
                  <th className="px-6 py-3 text-right text-sm font-bold text-white/80 uppercase tracking-wide">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {transactions.map(tx => (
                  <tr key={tx.id} className="hover:bg-white/5 transition border-white/5">
                    <td className="px-6 py-4 text-sm text-white/70">
                      {new Date(tx.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(tx.category)}`}>
                        {tx.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-white/70">
                      {tx.description || '-'}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`font-medium ${tx.type === 'income' ? 'text-emerald-300' : 'text-rose-300'}`}>
                        {tx.type.charAt(0).toUpperCase() + tx.type.slice(1)}
                      </span>
                    </td>
                    <td className={`px-6 py-4 text-sm font-semibold text-right ${
                      tx.type === 'income' ? 'text-emerald-300' : 'text-rose-300'
                    }`}>
                      {tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-white/50 text-lg">📭 No transactions found</p>
          </div>
        )}
      </div>
    </div>
  )
}
