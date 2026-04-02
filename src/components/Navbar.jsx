export default function Navbar({ userRole, onRoleChange, activeTab, onTabChange, theme, onThemeToggle }) {
  const getTabClasses = (tab) => (
    `px-4 py-2 rounded-lg transition font-medium ${
      activeTab === tab
        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
        : theme === 'dark'
          ? 'text-gray-300 hover:text-white hover:bg-white/10'
          : 'text-slate-700 hover:text-slate-900 hover:bg-slate-900/10'
    }`
  )

  const navClass = theme === 'dark'
    ? 'bg-gradient-to-r from-slate-800 to-slate-900 shadow-2xl border-b border-purple-500/20 backdrop-blur-md'
    : 'bg-gradient-to-r from-white to-slate-100 shadow-xl border-b border-slate-300'

  const titleClass = theme === 'dark'
    ? 'text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent'
    : 'text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-700 via-indigo-700 to-cyan-700 bg-clip-text text-transparent'

  return (
    <nav className={navClass}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col gap-4 md:gap-0 md:flex-row md:justify-between md:items-center">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <h1 className={titleClass}>FinVista</h1>
            
            <div className="hidden md:flex gap-4">
              <button
                onClick={() => onTabChange('dashboard')}
                className={getTabClasses('dashboard')}
              >
                Dashboard
              </button>
              <button
                onClick={() => onTabChange('transactions')}
                className={getTabClasses('transactions')}
              >
                Transactions
              </button>
            </div>
          </div>

          <div className="self-end md:self-auto flex items-center gap-2">
            <button
              type="button"
              onClick={onThemeToggle}
              className="px-3 py-2 rounded-lg bg-gradient-to-r from-slate-600 to-slate-800 text-white text-sm font-semibold shadow-lg hover:from-slate-700 hover:to-slate-900"
            >
              {theme === 'dark' ? '☀ Light' : '🌙 Dark'}
            </button>
            <label className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow-lg">
              <span className="text-sm font-semibold">👤 Role</span>
              <select
                value={userRole}
                onChange={(e) => onRoleChange(e.target.value)}
                className="bg-slate-900/20 border border-white/20 text-sm font-semibold rounded-md px-2 py-1 outline-none cursor-pointer"
                aria-label="Select role"
              >
                <option value="viewer" className="bg-slate-800 text-white">Viewer</option>
                <option value="admin" className="bg-slate-800 text-white">Admin</option>
              </select>
            </label>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 md:hidden mt-1">
          <button
            onClick={() => onTabChange('dashboard')}
            className={getTabClasses('dashboard')}
          >
            Dashboard
          </button>
          <button
            onClick={() => onTabChange('transactions')}
            className={getTabClasses('transactions')}
          >
            Transactions
          </button>
        </div>
      </div>
    </nav>
  )
}
