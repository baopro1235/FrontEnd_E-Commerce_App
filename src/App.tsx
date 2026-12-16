import './App.css';
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import Footer from './components/common/Footer';
import Header from './components/common/Header';
import { Toaster } from './components/ui/toast';
import ForgotPasswordPage from './features/auth/pages/forgot-password/ForgotPasswordPage';
import LoginPage from './features/auth/pages/login/LoginPage';
import RegisterPage from './features/auth/pages/register/RegisterPage';
import ProfilePage from './features/profile/pages/ProfilePage';
import AboutPage from './pages/AboutPage';
import CartPage from './pages/CartPage';
import CategoriesPage from './pages/CategoriesPage';
import CheckoutPage from './pages/CheckoutPage';
import ColorVisualizerPage from './pages/ColorVisualizerPage';
import ContactPage from './pages/ContactPage';
import HomePage from './pages/HomePage';
import OrderDetailPage from './pages/OrderDetailPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ProductsPage from './pages/ProductsPage';
import ProtectedRoute from './routes/ProtectedRoute';

function CartRoute() {
    const navigate = useNavigate();
    return <CartPage onProceedToCheckout={() => navigate('/checkout')} />;
}

function CheckoutRoute() {
    const navigate = useNavigate();
    return (
        <CheckoutPage
            onBackToCart={() => navigate('/cart')}
            onOrderCreated={(order) => navigate('/order-success', { state: { order } })}
        />
    );
}

function App() {
    return (
        <BrowserRouter>
            <div className="app-container">
                <Header />
                <div className="app-main">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/products" element={<ProductsPage />} />
                        <Route path="/products/:slug" element={<ProductDetailPage />} />
                        <Route path="/categories" element={<CategoriesPage />} />
                        <Route path="/color-visualizer" element={<ColorVisualizerPage />} />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path="/contact" element={<ContactPage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                        <Route path="/register" element={<RegisterPage />} />
                        <Route element={<ProtectedRoute />}>
                            <Route path="/profile" element={<ProfilePage />} />
                        </Route>
                        <Route path="/cart" element={<CartRoute />} />
                        <Route path="/checkout" element={<CheckoutRoute />} />
                        <Route path="/order-success" element={<OrderSuccessPage />} />
                        <Route path="/orders" element={<OrderHistoryPage />} />
                        <Route path="/orders/:id" element={<OrderDetailPage />} />
                        <Route path="*" element={<Navigate replace to="/" />} />
                    </Routes>
                </div>
                <Footer />
                <Toaster timeout={10000} />
            </div>
        </BrowserRouter>
    );
}

export default App;