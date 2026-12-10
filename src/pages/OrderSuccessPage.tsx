import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { useOrders } from "../hooks/useOrders";
import { SHIPPING_METHOD_LABELS } from "../types/order";
import type { Order } from "../types/order";
import { formatMoney, formatOrderDate } from "../utils/format";

interface OrderSuccessLocationState {
  order?: Order;
}

// trang thong bao dat hang thanh cong
export default function OrderSuccessPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { orders, loading } = useOrders(user?.id);

  const state = location.state as OrderSuccessLocationState | null;
  const stateOrder = state?.order;
  const order = stateOrder ?? orders[0];

  if (!stateOrder && loading) {
    return (
      <main className="py-5">
        <div className="container">
          <div className="card shadow-sm text-center py-5">
            <div className="card-body">
              <div className="spinner-border text-primary mb-2" role="status">
                <span className="visually-hidden">Đang tải...</span>
              </div>
              <p className="text-muted mb-0">Đang tải thông tin đơn hàng...</p>
            </div>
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
              <h1 className="h4 mb-2">Không tìm thấy thông tin đơn hàng</h1>
              <button
                type="button"
                className="btn btn-primary mt-2"
                onClick={() => navigate("/cart")}
              >
                Quay lại giỏ hàng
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
    <main className="py-5">
      <div className="container" style={{ maxWidth: 680 }}>
        <div className="card shadow-sm">
          <div className="card-body p-4 text-center">
            <div className="badge text-bg-success rounded-pill px-3 py-2 mb-3">
              Đặt hàng thành công
            </div>
            <h1 className="h3 mb-2">Cảm ơn bạn đã đặt hàng!</h1>
            <p className="text-muted mb-4">
              Đơn hàng <strong>{order.id}</strong> đã được ghi nhận lúc{" "}
              {formatOrderDate(order.createdAt)}.
            </p>

            <div className="border rounded p-3 text-start bg-light mb-4">
              <div className="row g-2 small">
                <div className="col-sm-4 text-muted">Người nhận</div>
                <div className="col-sm-8 fw-medium">
                  {order.shippingInfo.fullName} ({order.shippingInfo.phone})
                </div>

                <div className="col-sm-4 text-muted">Địa chỉ giao</div>
                <div className="col-sm-8">{order.shippingInfo.address}</div>

                <div className="col-sm-4 text-muted">Giao hàng</div>
                <div className="col-sm-8">{shippingLabel}</div>

                <div className="col-sm-4 text-muted">Thanh toán</div>
                <div className="col-sm-8">{paymentLabel}</div>

                <div className="col-sm-4 text-muted">Tổng thanh toán</div>
                <div className="col-sm-8 fw-bold text-primary">
                  {formatMoney(order.total)}
                </div>
              </div>
            </div>

            <div className="d-flex flex-wrap justify-content-center gap-2">
              <button
                type="button"
                className="btn btn-outline-primary"
                onClick={() => navigate(`/orders/${order.id}`)}
              >
                Xem chi tiết đơn hàng
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => navigate("/orders")}
              >
                Lịch sử đơn hàng
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigate("/cart")}
              >
                Quay lại giỏ hàng
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
