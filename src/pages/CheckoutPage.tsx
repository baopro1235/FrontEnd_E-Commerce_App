import { useState } from "react";
import type { FormEvent } from "react";
import { useCart } from "../contexts/CartContext";
import { getCartItemKey } from "../types/cart";
import type { PaymentMethod, ShippingInfo } from "../types/order";

interface CheckoutPageProps {
  onBackToCart: () => void;
}

function formatMoney(amount: number) {
  return amount.toLocaleString("vi-VN", {
    style: "currency",
    currency: "VND",
  });
}

const FREE_SHIPPING_THRESHOLD = 1000000;
const STANDARD_SHIPPING_FEE = 30000;

export default function CheckoutPage({ onBackToCart }: CheckoutPageProps) {
  const {
    selectedItems,
    selectedQuantity,
    selectedSubtotal,
    appliedCoupon,
    discountAmount,
    finalTotal,
  } = useCart();

  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    fullName: "",
    phone: "",
    address: "",
    note: "",
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");

  const shippingFee =
    selectedItems.length === 0 || selectedSubtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;
  const orderTotal = finalTotal + shippingFee;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
  }

  if (selectedItems.length === 0) {
    return (
      <main className="py-4">
        <div className="container">
          <div className="card shadow-sm text-center py-5">
            <div className="card-body">
              <h1 className="h4 mb-2">Chưa có sản phẩm để thanh toán</h1>
              <p className="text-muted mb-3">
                Vui lòng quay lại giỏ hàng và chọn ít nhất một sản phẩm sơn.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={onBackToCart}
              >
                Quay lại giỏ hàng
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="py-4">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
          <div>
            <h1 className="h3 mb-1">Thanh toán đơn hàng</h1>
            <p className="text-muted mb-0">
              Nhập thông tin giao hàng và chọn phương thức thanh toán
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            onClick={onBackToCart}
          >
            ← Quay lại giỏ hàng
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="row g-4 align-items-start">
            <div className="col-lg-7 d-flex flex-column gap-3">
              <section className="card shadow-sm">
                <div className="card-body">
                  <h2 className="h5 mb-3">Thông tin giao hàng</h2>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="checkout-fullname" className="form-label">
                        Họ và tên <span className="text-danger">*</span>
                      </label>
                      <input
                        id="checkout-fullname"
                        type="text"
                        className="form-control"
                        placeholder="Nguyễn Văn A"
                        value={shippingInfo.fullName}
                        onChange={(e) =>
                          setShippingInfo({ ...shippingInfo, fullName: e.target.value })
                        }
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="checkout-phone" className="form-label">
                        Số điện thoại <span className="text-danger">*</span>
                      </label>
                      <input
                        id="checkout-phone"
                        type="tel"
                        className="form-control"
                        placeholder="0901234567"
                        value={shippingInfo.phone}
                        onChange={(e) =>
                          setShippingInfo({ ...shippingInfo, phone: e.target.value })
                        }
                      />
                    </div>

                    <div className="col-12">
                      <label htmlFor="checkout-address" className="form-label">
                        Địa chỉ nhận hàng <span className="text-danger">*</span>
                      </label>
                      <input
                        id="checkout-address"
                        type="text"
                        className="form-control"
                        placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành"
                        value={shippingInfo.address}
                        onChange={(e) =>
                          setShippingInfo({ ...shippingInfo, address: e.target.value })
                        }
                      />
                    </div>

                    <div className="col-12">
                      <label htmlFor="checkout-note" className="form-label">
                        Ghi chú giao hàng
                      </label>
                      <textarea
                        id="checkout-note"
                        rows={2}
                        className="form-control"
                        placeholder="Ví dụ: Giao giờ hành chính, gọi trước khi giao..."
                        value={shippingInfo.note}
                        onChange={(e) =>
                          setShippingInfo({ ...shippingInfo, note: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </div>
              </section>

              <section className="card shadow-sm">
                <div className="card-body">
                  <h2 className="h5 mb-3">Phương thức thanh toán</h2>

                  <div className="d-flex flex-column gap-2">
                    <label className="border rounded p-3 d-flex align-items-start gap-2 cursor-pointer">
                      <input
                        className="form-check-input mt-1"
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={paymentMethod === "cod"}
                        onChange={() => setPaymentMethod("cod")}
                      />
                      <div>
                        <div className="fw-medium">Thanh toán khi nhận hàng (COD)</div>
                        <small className="text-muted">
                          Kiểm tra hàng và thanh toán trực tiếp cho nhân viên giao hàng.
                        </small>
                      </div>
                    </label>

                    <label className="border rounded p-3 d-flex align-items-start gap-2 cursor-pointer">
                      <input
                        className="form-check-input mt-1"
                        type="radio"
                        name="paymentMethod"
                        value="bank_transfer"
                        checked={paymentMethod === "bank_transfer"}
                        onChange={() => setPaymentMethod("bank_transfer")}
                      />
                      <div>
                        <div className="fw-medium">Chuyển khoản ngân hàng</div>
                        <small className="text-muted">
                          Chuyển khoản theo mã đơn hàng sau khi xác nhận đặt hàng.
                        </small>
                      </div>
                    </label>
                  </div>

                  {paymentMethod === "bank_transfer" && (
                    <div className="alert alert-info mt-3 mb-0 small">
                      <strong>Thông tin chuyển khoản:</strong> Vietcombank · STK:{" "}
                      <code>0123456789</code> · Chủ TK: <strong>Cửa hàng Sơn Nước</strong>
                    </div>
                  )}
                </div>
              </section>
            </div>

            <aside className="col-lg-5">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h2 className="h5 mb-3">
                    Tóm tắt đơn hàng ({selectedQuantity} sản phẩm)
                  </h2>

                  <ul className="list-group list-group-flush mb-3">
                    {selectedItems.map((item) => (
                      <li
                        key={getCartItemKey(item)}
                        className="list-group-item px-0 d-flex justify-content-between align-items-start gap-2"
                      >
                        <div>
                          <div className="fw-medium">{item.name}</div>
                          <small className="text-muted">
                            {item.brand} · {item.volume} · {item.color} × {item.quantity}
                          </small>
                        </div>
                        <span className="fw-medium text-nowrap">
                          {formatMoney(item.price * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Tạm tính</span>
                    <span>{formatMoney(selectedSubtotal)}</span>
                  </div>

                  {appliedCoupon && discountAmount > 0 && (
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">
                        Giảm giá ({appliedCoupon.code})
                      </span>
                      <span className="text-success">
                        −{formatMoney(discountAmount)}
                      </span>
                    </div>
                  )}

                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Phí giao hàng</span>
                    <span>
                      {shippingFee === 0 ? (
                        <span className="text-success">Miễn phí</span>
                      ) : (
                        formatMoney(shippingFee)
                      )}
                    </span>
                  </div>

                  <hr />

                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="fw-semibold">Tổng thanh toán</span>
                    <strong className="fs-5 text-primary">
                      {formatMoney(orderTotal)}
                    </strong>
                  </div>

                  <button type="submit" className="btn btn-primary w-100">
                    Xác nhận đặt hàng
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </form>
      </div>
    </main>
  );
}
