import './App.css'
import type { ReactNode } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router'
import ShopNavbar from './components/layout/ShopNavbar'
import { Toaster } from './components/ui/toast'
import ForgotPasswordPage from './features/auth/pages/forgot-password/ForgotPasswordPage'
import LoginPage from './features/auth/pages/login/LoginPage'
import RegisterPage from './features/auth/pages/register/RegisterPage'
import ProfilePage from './features/profile/pages/ProfilePage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import OrderDetailPage from './pages/OrderDetailPage'
import OrderHistoryPage from './pages/OrderHistoryPage'
import OrderSuccessPage from './pages/OrderSuccessPage'
import ProtectedRoute from './routes/ProtectedRoute'

function TransactionLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-vh-100 d-flex flex-column">
      <ShopNavbar />
      <div className="flex-grow-1">{children}</div>
    </div>
  )
}

function CartRoute() {
  const navigate = useNavigate()
  return (
    <TransactionLayout>
      <CartPage onProceedToCheckout={() => navigate('/checkout')} />
    </TransactionLayout>
  )
}

function CheckoutRoute() {
  const navigate = useNavigate()
  return (
    <TransactionLayout>
      <CheckoutPage
        onBackToCart={() => navigate('/cart')}
        onOrderCreated={(order) => navigate('/order-success', { state: { order } })}
      />
    </TransactionLayout>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate replace to="/cart" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
        <Route path="/cart" element={<CartRoute />} />
        <Route path="/checkout" element={<CheckoutRoute />} />
        <Route
          path="/order-success"
          element={
            <TransactionLayout>
              <OrderSuccessPage />
            </TransactionLayout>
          }
        />
        <Route
          path="/orders"
          element={
            <TransactionLayout>
              <OrderHistoryPage />
            </TransactionLayout>
          }
        />
        <Route
          path="/orders/:id"
          element={
            <TransactionLayout>
              <OrderDetailPage />
            </TransactionLayout>
          }
        />
      </Routes>
      <Toaster timeout={10000} />
    </BrowserRouter>
  )
}

export default App
