import { mockTransactions } from '../data/mockData'

const STORAGE_KEY = 'fd_transactions'
const NETWORK_DELAY_MS = 350
const CURRENT_YEAR = new Date().getFullYear()

const wait = (ms) => new Promise((resolve) => {
  setTimeout(resolve, ms)
})

const normalizeStaleTransactionDates = (transactions) => {
  return transactions.map((transaction) => {
    const parsedDate = new Date(transaction.date)
    if (Number.isNaN(parsedDate.getTime())) {
      return transaction
    }

    const entryYear = parsedDate.getFullYear()
    if (!Number.isFinite(entryYear) || entryYear >= CURRENT_YEAR) {
      return transaction
    }

    const shiftedDate = new Date(parsedDate)
    shiftedDate.setFullYear(CURRENT_YEAR)

    return {
      ...transaction,
      date: shiftedDate.toISOString().split('T')[0],
    }
  })
}

const readTransactionsFromStorage = () => {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    return [...mockTransactions]
  }

  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return [...mockTransactions]
    }

    return normalizeStaleTransactionDates(parsed)
  } catch {
    return [...mockTransactions]
  }
}

const writeTransactionsToStorage = (transactions) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
}

export async function fetchTransactions() {
  await wait(NETWORK_DELAY_MS)
  const transactions = readTransactionsFromStorage()
  writeTransactionsToStorage(transactions)
  return transactions
}

export async function createTransaction(newTransaction) {
  await wait(NETWORK_DELAY_MS)
  const transactions = readTransactionsFromStorage()
  const created = {
    ...newTransaction,
    id: Date.now(),
  }
  const updated = [...transactions, created]
  writeTransactionsToStorage(updated)
  return created
}
