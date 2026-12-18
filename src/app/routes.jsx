import ReconciliationPage from '../features/reconciliation/ReconciliationPage.jsx'
import AccountsPage from '../features/ledger/AccountsPage.jsx'
import TransactionsPage from '../features/ledger/TransactionsPage.jsx'
import StatementsPage from '../features/ledger/StatementsPage.jsx'
import AuditPage from '../features/ledger/AuditPage.jsx'
import AppLayout from './layout/AppLayout.jsx'
import HomePage from '../features/home/HomePage.jsx'
import LoginPage from '../features/auth/LoginPage.jsx'
import RegisterPage from '../features/auth/RegisterPage.jsx'
import NotFoundPage from '../features/home/NotFoundPage.jsx'

export const appRoutes = [
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/accounts', element: <AccountsPage /> },
      { path: '/transactions', element: <TransactionsPage /> },
      { path: '/statements', element: <StatementsPage /> },
      { path: '/reconciliation', element: <ReconciliationPage /> },
      { path: '/audit', element: <AuditPage /> },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
]
