import { useLocation, useNavigate } from "react-router";
import { useCart } from "../../contexts/CartContext";

// thanh dieu huong dung chung cho cac trang gio hang va don hang
export default function ShopNavbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalQuantity } = useCart();

  const isCart = location.pathname === "/cart";
  const isCheckout = location.pathname === "/checkout";
  const isOrders = location.pathname.startsWith("/orders");

  return (
    <header className="bg-white border-bottom shadow-sm">
      <div className="container py-2 d-flex flex-wrap justify-content-between align-items-center gap-2">
        <button
          type="button"
          className="btn btn-link text-decoration-none fw-bold fs-5 text-primary p-0"
          onClick={() => navigate("/cart")}
        >
          Paint Store
        </button>

        <nav className="d-flex flex-wrap gap-2" aria-label="Điều hướng giao dịch">
          <button
            type="button"
            className={`btn btn-sm ${isCart ? "btn-primary" : "btn-outline-secondary"}`}
            onClick={() => navigate("/cart")}
          >
            Giỏ hàng ({totalQuantity})
          </button>
          <button
            type="button"
            className={`btn btn-sm ${isCheckout ? "btn-primary" : "btn-outline-secondary"}`}
            onClick={() => navigate("/checkout")}
          >
            Thanh toán
          </button>
          <button
            type="button"
            className={`btn btn-sm ${isOrders ? "btn-primary" : "btn-outline-secondary"}`}
            onClick={() => navigate("/orders")}
          >
            Lịch sử đơn hàng
          </button>
        </nav>
      </div>
    </header>
  );
}
