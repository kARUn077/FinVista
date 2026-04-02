import { useEffect, useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'
import TransactionsList from './components/TransactionsList'
import InsightsSection from './components/InsightsSection'
import { createTransaction, fetchTransactions } from './services/transactionsApi'

function App() {
  const [activeTab, setActiveTab] = useState(() => localStorage.getItem('fd_active_tab') || 'dashboard')
  const [userRole, setUserRole] = useState(() => localStorage.getItem('fd_user_role') || 'viewer')
  const [theme, setTheme] = useState(() => localStorage.getItem('fd_theme') || 'dark')
  const [transactions, setTransactions] = useState([])
  const [isLoadingTransactions, setIsLoadingTransactions] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [filterCategory, setFilterCategory] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')

  useEffect(() => {
    const loadTransactions = async () => {
      setIsLoadingTransactions(true)
      setLoadError('')

      try {
        const data = await fetchTransactions()
        setTransactions(data)
      } catch {
        setLoadError('Unable to load transactions from mock API.')
      } finally {
        setIsLoadingTransactions(false)
      }
    }

    loadTransactions()
  }, [])

  useEffect(() => {
    localStorage.setItem('fd_user_role', userRole)
  }, [userRole])

  useEffect(() => {
    localStorage.setItem('fd_active_tab', activeTab)
  }, [activeTab])

  useEffect(() => {
    localStorage.setItem('fd_theme', theme)
  }, [theme])

  const filteredTransactions = useMemo(() => {
    let filtered = [...transactions]
    
    if (filterCategory && filterCategory !== 'all') {
      filtered = filtered.filter(t => t.category === filterCategory)
    }

    if (filterType && filterType !== 'all') {
      filtered = filtered.filter(t => t.type === filterType)
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim()
      filtered = filtered.filter((t) => {
        const amountText = String(t.amount)
        return (
          t.category.toLowerCase().includes(query) ||
          t.type.toLowerCase().includes(query) ||
          (t.description || '').toLowerCase().includes(query) ||
          t.date.includes(query) ||
          amountText.includes(query)
        )
      })
    }

    filtered.sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.date) - new Date(a.date)
      } else if (sortBy === 'amount') {
        return b.amount - a.amount
      }
      return 0
    })

    return filtered
  }, [transactions, filterCategory, filterType, searchQuery, sortBy])

  const stats = useMemo(() => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0)
    
    const expenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)
    
    return {
      totalBalance: income - expenses,
      income,
      expenses
    }
  }, [transactions])

  const handleAddTransaction = async (newTx) => {
    const created = await createTransaction(newTx)
    setTransactions((prev) => [...prev, created])
  }

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const appShellClass = theme === 'dark'
    ? 'min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900'
    : 'min-h-screen bg-gradient-to-br from-slate-100 via-indigo-100 to-cyan-100'

  return (
    <div className={appShellClass}>
      <Navbar 
        userRole={userRole} 
        onRoleChange={setUserRole}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        theme={theme}
        onThemeToggle={toggleTheme}
      />
      
      <main className="container mx-auto px-4 py-6">
        {loadError && (
          <div className="mb-6 rounded-xl border border-rose-400/40 bg-rose-900/30 px-4 py-3 text-rose-100">
            {loadError}
          </div>
        )}

        {isLoadingTransactions && (
          <div className="mb-6 rounded-xl border border-cyan-400/40 bg-cyan-900/30 px-4 py-3 text-cyan-100">
            Loading transactions from mock API...
          </div>
        )}

        {activeTab === 'dashboard' && (
          <>
            <Dashboard stats={stats} transactions={transactions} />
            <InsightsSection transactions={transactions} />
          </>
        )}
        
        {activeTab === 'transactions' && (
          <TransactionsList 
            transactions={filteredTransactions}
            stats={stats}
            filterCategory={filterCategory}
            onFilterChange={setFilterCategory}
            filterType={filterType}
            onTypeFilterChange={setFilterType}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onAddTransaction={handleAddTransaction}
            userRole={userRole}
          />
        )}
      </main>
    </div>
  )
}

export default App
