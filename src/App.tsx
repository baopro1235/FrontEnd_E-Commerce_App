import './App.css'
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router'
import LoginPage from './features/auth/pages/login/LoginPage'
import RegisterPage from './features/auth/pages/register/RegisterPage'
import ProfilePage from './features/profile/pages/ProfilePage'
import { useAuth } from './context/AuthContext'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import OrderDetailPage from './pages/OrderDetailPage'
import OrderHistoryPage from './pages/OrderHistoryPage'
import OrderSuccessPage from './pages/OrderSuccessPage'

function AuthenticatedProfile() {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? <ProfilePage /> : <Navigate replace to="/login" />
}

function CartRoute() {
  const navigate = useNavigate()
  return <CartPage onProceedToCheckout={() => navigate('/checkout')} />
}

function CheckoutRoute() {
  const navigate = useNavigate()
  return (
    <CheckoutPage
      onBackToCart={() => navigate('/cart')}
      onOrderCreated={(order) => navigate('/order-success', { state: { order } })}
    />
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate replace to="/cart" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/profile" element={<AuthenticatedProfile />} />
        <Route path="/cart" element={<CartRoute />} />
        <Route path="/checkout" element={<CheckoutRoute />} />
        <Route path="/order-success" element={<OrderSuccessPage />} />
        <Route path="/orders" element={<OrderHistoryPage />} />
        <Route path="/orders/:id" element={<OrderDetailPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
