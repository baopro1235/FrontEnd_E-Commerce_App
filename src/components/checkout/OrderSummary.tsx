import { getCartItemKey } from "../../types/cart";
import type { CartItem } from "../../types/cart";
import { formatMoney } from "../../utils/format";

interface OrderSummaryProps {
  items: CartItem[];
  totalQuantity: number;
  subtotal: number;
  couponCode: string | null;
  discountAmount: number;
  shippingFee: number;
  orderTotal: number;
  submitting?: boolean;
}

// hien thi tom tat san pham va tong tien don hang
export default function OrderSummary({
  items,
  totalQuantity,
  subtotal,
  couponCode,
  discountAmount,
  shippingFee,
  orderTotal,
  submitting = false,
}: OrderSummaryProps) {
  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="h5 mb-3">Tóm tắt đơn hàng ({totalQuantity} sản phẩm)</h2>

        <ul className="list-group list-group-flush mb-3">
          {items.map((item) => (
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
          <span>{formatMoney(subtotal)}</span>
        </div>

        {couponCode && discountAmount > 0 && (
          <div className="d-flex justify-content-between mb-2">
            <span className="text-muted">Giảm giá ({couponCode})</span>
            <span className="text-success">−{formatMoney(discountAmount)}</span>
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
          <strong className="fs-5 text-primary">{formatMoney(orderTotal)}</strong>
        </div>

        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={submitting}
        >
          {submitting ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                aria-hidden="true"
              />
              Đang xử lý đơn hàng...
            </>
          ) : (
            "Xác nhận đặt hàng"
          )}
        </button>
      </div>
    </div>
  );
}
