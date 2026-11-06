import { cartItems } from "../data/cartItems";

// định dạng số tiền theo tiền việt
function formatMoney(amount: number) {
  return amount.toLocaleString("vi-VN", {
    style: "currency",
    currency: "VND",
  });
}

// hiển thị giỏ hàng với dữ liệu mẫu
export default function CartPage() {
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <main className="cart-page">
      <h1>giỏ hàng</h1>
      <p className="cart-description">Kiểm tra sản phẩm sơn trước khi đặt hàng</p>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Giỏ hàng của bạn đang trống</p>
      ) : (
        <div className="cart-layout">
          <section className="cart-products" aria-label="sản phẩm trong giỏ">
            {cartItems.map((item) => (
              <article
                className="cart-item"
                key={`${item.productId}-${item.volume}-${item.color}`}
              >
                <div className="paint-placeholder" aria-hidden="true">
                  <span>SƠN</span>
                  <small>{item.volume}</small>
                </div>

                <div className="item-info">
                  <h2>{item.name}</h2>
                  <p>Thương hiệu: {item.brand}</p>
                  <p>Dung tích: {item.volume} · Màu: {item.color}</p>
                  <p>Đơn giá: {formatMoney(item.price)}</p>
                  <p>Số lượng: {item.quantity}</p>
                </div>

                <strong className="item-total">
                  {formatMoney(item.price * item.quantity)}
                </strong>
              </article>
            ))}
          </section>

          <aside className="cart-summary">
            <h2>tóm tắt đơn hàng</h2>
            <div className="summary-row">
              <span>Tạm tính</span>
              <strong>{formatMoney(subtotal)}</strong>
            </div>
            <p>Phí giao hàng sẽ được tính khi thanh toán</p>
            <button type="button" disabled>Tiến hành thanh toán</button>
            <small>Chức năng thanh toán sẽ được bổ sung sau</small>
          </aside>
        </div>
      )}
    </main>
  );
}
