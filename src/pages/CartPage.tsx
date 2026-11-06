import { useCart } from "../contexts/CartContext";

// định dạng số tiền theo tiền việt
function formatMoney(amount: number) {
  return amount.toLocaleString("vi-VN", {
    style: "currency",
    currency: "VND",
  });
}

// hiển thị giỏ hàng và xử lý thao tác sản phẩm
export default function CartPage() {
  const { items, totalQuantity, subtotal, storageError, updateQuantity, removeItem } = useCart();

  return (
    <main className="cart-page">
      <h1>giỏ hàng</h1>
      <p className="cart-description">Kiểm tra sản phẩm sơn trước khi đặt hàng</p>
      {storageError && <p role="alert">{storageError}</p>}

      {items.length === 0 ? (
        <p className="empty-cart">Giỏ hàng của bạn đang trống</p>
      ) : (
        <div className="cart-layout">
          <section className="cart-products" aria-label="sản phẩm trong giỏ">
            {items.map((item) => (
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
                  <div className="quantity-controls" role="group" aria-label={`số lượng ${item.name} ${item.volume} ${item.color}`}>
                    <span>Số lượng:</span>
                    <button
                      type="button"
                      aria-label="giảm số lượng"
                      disabled={item.quantity <= 1}
                      onClick={() => updateQuantity(item, item.quantity - 1)}
                    >−</button>
                    <span aria-live="polite">{item.quantity}</span>
                    <button
                      type="button"
                      aria-label="tăng số lượng"
                      onClick={() => updateQuantity(item, item.quantity + 1)}
                    >+</button>
                  </div>
                  <button className="remove-item" type="button" onClick={() => removeItem(item)}>
                    Xóa sản phẩm
                  </button>
                </div>

                <strong className="item-total">
                  {formatMoney(item.price * item.quantity)}
                </strong>
              </article>
            ))}
          </section>

          <aside className="cart-summary">
            <h2>tóm tắt đơn hàng</h2>
            <p>Tổng số lượng: {totalQuantity}</p>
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
