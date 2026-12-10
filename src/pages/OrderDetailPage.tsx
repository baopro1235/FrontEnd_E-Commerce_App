import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import OrderStatusBadge from "../components/orders/OrderStatusBadge";
import OrderTimeline from "../components/orders/OrderTimeline";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../contexts/CartContext";
import { useOrderDetail } from "../hooks/useOrders";
import { getCartItemKey } from "../types/cart";
import { SHIPPING_METHOD_LABELS } from "../types/order";
import { formatMoney, formatOrderDate } from "../utils/format";

// trang chi tiet don hang va thong tin giao nhan
export default function OrderDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();

  const {
    order,
    loading,
    error,
    cancelling,
    cancelError,
    cancelCurrentOrder,
    reload,
  } = useOrderDetail(id, user?.id);
  const [confirmingOrderId, setConfirmingOrderId] = useState<string | null>(
    null,
  );

  const confirmingCancel = Boolean(order && confirmingOrderId === order.id);

  function handleReorder() {
    if (!order) return;
    order.items.forEach((item) => addToCart(item));
    navigate("/cart");
  }

  async function handleConfirmCancel() {
    if (!order) return;
    const cancelled = await cancelCurrentOrder();
    if (cancelled) {
      setConfirmingOrderId(null);
    }
  }

  if (loading) {
    return (
      <main className="py-5">
        <div className="container">
          <div className="card shadow-sm text-center py-5">
            <div className="card-body">
              <div className="spinner-border text-primary mb-2" role="status">
                <span className="visually-hidden">Đang tải...</span>
              </div>
              <p className="text-muted mb-0">Đang tải chi tiết đơn hàng...</p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="py-5">
        <div className="container">
          <div className="alert alert-danger d-flex flex-wrap justify-content-between align-items-center gap-2">
            <span>{error}</span>
            <button
              type="button"
              className="btn btn-sm btn-outline-danger"
              onClick={reload}
            >
              Thử lại
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="py-5">
        <div className="container">
          <div className="card shadow-sm text-center py-5">
            <div className="card-body">
              <h1 className="h4 mb-2">Không tìm thấy đơn hàng</h1>
              <p className="text-muted mb-3">
                Mã đơn hàng không tồn tại hoặc không thuộc tài khoản hiện tại.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigate("/orders")}
              >
                Về lịch sử đơn hàng
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const paymentLabel =
    order.paymentMethod === "cod"
      ? "Thanh toán khi nhận hàng (COD)"
      : "Chuyển khoản ngân hàng";
  const shippingLabel =
    SHIPPING_METHOD_LABELS[order.shippingMethod ?? "standard"];

  return (
    <main className="py-4">
      <div className="container">
        <div className="d-none d-print-block mb-3 border-bottom pb-2">
          <div className="fw-bold fs-5">HÓA ĐƠN BÁN HÀNG — PAINT STORE</div>
          <div className="small text-muted">
            Mã đơn: {order.id} · Ngày đặt: {formatOrderDate(order.createdAt)}
          </div>
        </div>

        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
          <div>
            <div className="d-flex align-items-center gap-2 mb-1">
              <h1 className="h3 mb-0">Đơn hàng {order.id}</h1>
              <OrderStatusBadge status={order.status} />
            </div>
            <p className="text-muted mb-0 small">
              Đặt lúc: {formatOrderDate(order.createdAt)}
            </p>
          </div>
          <div className="d-flex gap-2 d-print-none">
            <button
              type="button"
              className="btn btn-outline-primary btn-sm"
              onClick={() => window.print()}
            >
              In hóa đơn
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm"
              onClick={() => navigate("/orders")}
            >
              ← Quay lại lịch sử đơn
            </button>
          </div>
        </div>

        <OrderTimeline status={order.status} />

        <div className="row g-4 align-items-start">
          <div className="col-lg-7 d-flex flex-column gap-3">
            <section className="card shadow-sm">
              <div className="card-body">
                <h2 className="h5 mb-3">Sản phẩm đã đặt</h2>
                <ul className="list-group list-group-flush">
                  {order.items.map((item) => (
                    <li
                      key={getCartItemKey(item)}
                      className="list-group-item px-0 d-flex justify-content-between align-items-start gap-2"
                    >
                      <div>
                        <div className="fw-medium">{item.name}</div>
                        <small className="text-muted">
                          {item.brand} · {item.volume} · Màu {item.color}
                        </small>
                        <div className="small text-muted">
                          {formatMoney(item.price)} × {item.quantity}
                        </div>
                      </div>
                      <strong className="text-nowrap">
                        {formatMoney(item.price * item.quantity)}
                      </strong>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="card shadow-sm">
              <div className="card-body">
                <h2 className="h5 mb-3">Thông tin giao hàng</h2>
                <div className="row g-2 small">
                  <div className="col-sm-4 text-muted">Người nhận</div>
                  <div className="col-sm-8 fw-medium">
                    {order.shippingInfo.fullName}
                  </div>

                  <div className="col-sm-4 text-muted">Số điện thoại</div>
                  <div className="col-sm-8">{order.shippingInfo.phone}</div>

                  <div className="col-sm-4 text-muted">Địa chỉ</div>
                  <div className="col-sm-8">{order.shippingInfo.address}</div>

                  {order.shippingInfo.note && (
                    <>
                      <div className="col-sm-4 text-muted">Ghi chú</div>
                      <div className="col-sm-8">{order.shippingInfo.note}</div>
                    </>
                  )}

                  <div className="col-sm-4 text-muted">Hình thức giao</div>
                  <div className="col-sm-8">{shippingLabel}</div>

                  <div className="col-sm-4 text-muted">Thanh toán</div>
                  <div className="col-sm-8">{paymentLabel}</div>
                </div>
              </div>
            </section>
          </div>

          <aside className="col-lg-5">
            <div className="card shadow-sm">
              <div className="card-body">
                <h2 className="h5 mb-3">Tổng kết thanh toán</h2>

                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Tạm tính</span>
                  <span>{formatMoney(order.subtotal)}</span>
                </div>

                {order.couponCode && order.discount > 0 && (
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">
                      Giảm giá ({order.couponCode})
                    </span>
                    <span className="text-success">
                      −{formatMoney(order.discount)}
                    </span>
                  </div>
                )}

                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Phí giao hàng</span>
                  <span>
                    {order.shippingFee === 0 ? (
                      <span className="text-success">Miễn phí</span>
                    ) : (
                      formatMoney(order.shippingFee)
                    )}
                  </span>
                </div>

                <hr />

                <div className="d-flex justify-content-between align-items-center">
                  <span className="fw-semibold">Tổng cộng</span>
                  <strong className="fs-5 text-primary">
                    {formatMoney(order.total)}
                  </strong>
                </div>

                <div className="d-print-none">
                  <button
                    type="button"
                    className="btn btn-primary w-100 mt-3"
                    onClick={handleReorder}
                  >
                    Mua lại đơn này
                  </button>

                  {order.status === "pending" && !confirmingCancel && (
                    <button
                      type="button"
                      className="btn btn-outline-danger w-100 mt-3"
                      onClick={() => setConfirmingOrderId(order.id)}
                    >
                      Hủy đơn hàng
                    </button>
                  )}

                  {order.status === "pending" && confirmingCancel && (
                    <div className="alert alert-warning mt-3 mb-0 small">
                      <div className="fw-medium mb-2">
                        Bạn chắc chắn muốn hủy đơn hàng này?
                      </div>
                      {cancelError && (
                        <div className="text-danger mb-2">{cancelError}</div>
                      )}
                      <div className="d-flex gap-2">
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          disabled={cancelling}
                          onClick={handleConfirmCancel}
                        >
                          {cancelling ? "Đang hủy..." : "Xác nhận hủy"}
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline-secondary btn-sm"
                          disabled={cancelling}
                          onClick={() => setConfirmingOrderId(null)}
                        >
                          Giữ lại
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
