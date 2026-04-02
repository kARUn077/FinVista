# FinVista

A clean, interactive finance dashboard built with React and Tailwind CSS. This project demonstrates a complete frontend solution for tracking and understanding financial activity.

## ✅ Submission Snapshot

- Core requirements completed: dashboard, transactions, role-based UI, insights, and state management
- Optional enhancements included: local storage persistence, export (CSV/JSON), advanced filters, theme toggle, and mock API-style async service
- Frontend-only implementation with mock data and no backend dependency
- Responsive across mobile, tablet, and desktop layouts

## 📋 Features

### 1. Dashboard Overview
- **Summary Cards**: View Total Balance, Income, and Expenses at a glance
- **Balance Trend Chart**: Line chart showing balance changes over time
- **Spending Breakdown**: Pie chart showing expense distribution by category
- Clean, card-based layout with hover effects

### 2. Transactions Section  
- **Transaction List**: Display all transactions with date, category, type, and amount
- **Filtering**: Filter transactions by category and type
- **Search**: Search by category, type, date, amount, or description
- **Sorting**: Sort by date (newest first) or amount (highest first)
- **Export**: Export currently visible transactions as CSV or JSON
- **Responsive Table**: Works smoothly on all screen sizes

### 3. Role-Based UI (RBAC Simulation)
- **Viewer Role**: Can only view data and reports
- **Admin Role**: Can view data and add new transactions
- Easy role switching via dropdown in navbar

### 4. Insights Section
- **Highest Spending Category**: Shows which category you spend the most on
- **Monthly Comparison**: Compares current month expenses with previous month
- **Average Transaction Size**: Calculate average amount per transaction
- **Transaction Count**: Total number of transactions recorded

### 5. State Management
- Uses React hooks (useState, useMemo) for efficient state management
- Proper filtering and sorting with memoization for performance
- Data and role preferences persist using local storage

### 6. Optional Enhancements Implemented
- **Theme Toggle**: Switch between dark and light visual shells
- **Mock API Integration**: Async transaction loading/creation via service layer
- **Data Persistence**: Transactions stored in local storage
- **Export Actions**: CSV and JSON export from Transactions section
- **Advanced Filters**: Category + type + text search

## 🛠️ Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + PostCSS
- **Charts**: Chart.js + react-chartjs-2
- **Node Version**: 18+

## 📦 Installation

### Prerequisites
- Node.js 18 or higher
- npm or yarn

### Setup Steps

1. **Clone/Download the project**
```bash
cd "Finance Dashboard UI"
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The app will run on `http://localhost:5173`

4. **Build for production**
```bash
npm run build
```

## 🎯 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx              # Navigation and role selector
│   ├── Dashboard.jsx           # Main dashboard with cards and charts
│   ├── BalanceTrendChart.jsx   # Line chart component
│   ├── SpendingBreakdownChart.jsx  # Pie chart component
│   ├── TransactionsList.jsx    # Transactions table and add form
│   └── InsightsSection.jsx     # Financial insights display
├── data/
│   └── mockData.js             # Mock transactions and categories
├── App.jsx                      # Main app component with state
├── main.jsx                     # Entry point
└── index.css                    # Tailwind and custom styles
```

## 🚀 Quick Start Guide

### Viewing Data
1. On the **Dashboard** tab, view your financial summary and trends
2. Switch to **Transactions** to see all transactions in detail
3. Check the **Insights** section for key financial metrics

### Switching Roles
- Use the **Role** dropdown in the top-right corner
- **Viewer**: Can only see data
- **Admin**: Can add new transactions

### Adding Transactions (Admin Only)
1. Switch to **Admin** role
2. Go to **Transactions** tab
3. Click **+ Add Transaction**
4. Fill in the form and submit
5. New transaction appears in the list immediately

### Filtering & Sorting
- Use the **Filter by Category** dropdown to see specific categories
- Use **Type** filter for income/expense only views
- Use **Search** to quickly find relevant transactions
- Use **Sort by** to change ordering (date or amount)

### Exporting Data
- Use **Export CSV** for spreadsheet-friendly data
- Use **Export JSON** for structured data sharing

## 💡 Design Approach

This project follows these principles:

1. **Simplicity First**: Clean UI without unnecessary complexity
2. **User-Centric**: Intuitive navigation and interactions
3. **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
4. **Performance**: Optimized with React memoization and efficient rendering
5. **Maintainability**: Well-organized component structure with clear separation of concerns

## 📊 Data Structure

### Transaction Object
```javascript
{
  id: number,
  date: "YYYY-MM-DD",
  amount: number,
  category: string,
  type: "income" | "expense",
  description: string
}
```

### Supported Categories
- Groceries
- Entertainment
- Transport
- Utilities
- Healthcare
- Education
- Salary
- Freelance
- Others

## 🎨 Color Scheme

The dashboard uses a clean color palette:
- **Primary**: Blue (#3b82f6)
- **Secondary**: Purple (#8b5cf6)
- **Success**: Green (#10b981)
- **Danger**: Red (#ef4444)
- **Background**: Light Gray (#f3f4f6)

## 📱 Responsiveness

The dashboard is fully responsive:
- **Mobile**: Single column layout, touch-friendly
- **Tablet**: Two-column grid for cards and charts
- **Desktop**: Multi-column layouts with full information display

## 🔄 What's Included

✅ Dashboard overview with cards  
✅ Two visualizations (line and pie charts)  
✅ Transactions list with filtering and sorting  
✅ Advanced filtering (category + type + search)  
✅ Add transaction form (Admin only)  
✅ Role-based UI switching  
✅ Financial insights  
✅ Mock data  
✅ Responsive design  
✅ Clean, modern UI  
✅ Proper state management
✅ Local storage persistence
✅ CSV/JSON export
✅ Theme toggle (dark/light)
✅ Mock API integration (async service)

## 🎓 Key Implementation Details

### State Management Pattern
The app uses a parent-component state management approach:
- State lives in `App.jsx`
- Child components receive props
- Handlers are passed down for updates

### Performance Optimization
- `useMemo` for expensive calculations (filtering, sorting, chart data)
- Proper key usage in lists
- Component splitting for cleaner code

### Mock Data
The project includes 12 sample transactions spanning different categories to demonstrate all features. You can modify or add more in `src/data/mockData.js`.

## 📝 Future Enhancements (Optional)

- Dark mode toggle
- Advanced date range filtering
- Budget goals and tracking
- Multiple account support
- Transaction edit/delete
- Mock API integration
- Rich animation presets and page transitions

## 📧 Notes

This is a frontend-only implementation focused on UI/UX and component design. The backend integration is not included but can be added by replacing mock data with API calls.

---

Built with ❤️ for the Zorvyn Internship Program
