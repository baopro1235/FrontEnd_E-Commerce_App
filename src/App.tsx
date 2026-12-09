import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/common/Header';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CategoriesPage from './pages/CategoriesPage';
import ForgotPasswordPage from './features/auth/pages/forgot-password/ForgotPasswordPage';
import LoginPage from './features/auth/pages/login/LoginPage';
import RegisterPage from './features/auth/pages/register/RegisterPage';
import ProfilePage from './features/profile/pages/ProfilePage';
import ProtectedRoute from './routes/ProtectedRoute';
import { Toaster } from './components/ui/toast';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
        </Routes>
        <Toaster timeout={10000} />
      </div>
    </BrowserRouter>
  );
}

export default App;
