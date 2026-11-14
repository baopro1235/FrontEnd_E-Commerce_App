import { useState } from "react";
import { CartProvider, useCart } from "./contexts/CartContext";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";

type ActivePage = "cart" | "checkout";

function AppContent() {
  const [activePage, setActivePage] = useState<ActivePage>("cart");
  const { totalQuantity } = useCart();

  return (
    <div className="min-vh-100 d-flex flex-column">
      <header className="bg-white border-bottom shadow-sm">
        <div className="container py-2 d-flex flex-wrap justify-content-between align-items-center gap-2">
          <span className="fw-bold fs-5 text-primary">Paint Store</span>

          <nav className="d-flex gap-2" aria-label="Điều hướng giao dịch">
            <button
              type="button"
              className={`btn btn-sm ${
                activePage === "cart" ? "btn-primary" : "btn-outline-secondary"
              }`}
              onClick={() => setActivePage("cart")}
            >
              Giỏ hàng ({totalQuantity})
            </button>
            <button
              type="button"
              className={`btn btn-sm ${
                activePage === "checkout" ? "btn-primary" : "btn-outline-secondary"
              }`}
              onClick={() => setActivePage("checkout")}
            >
              Thanh toán
            </button>
          </nav>
        </div>
      </header>

      <div className="flex-grow-1">
        {activePage === "cart" ? (
          <CartPage onProceedToCheckout={() => setActivePage("checkout")} />
        ) : (
          <CheckoutPage onBackToCart={() => setActivePage("cart")} />
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
