import { useState } from "react";
import { useNavigate } from "react-router";
import OrderCard from "../components/orders/OrderCard";
import { useAuth } from "../context/AuthContext";
import { getOrdersByUser } from "../data/orders";
import { ORDER_STATUS_LABELS } from "../types/order";
import type { OrderStatus } from "../types/order";
import { formatMoney } from "../utils/format";

type FilterStatus = "all" | OrderStatus;

const FILTER_OPTIONS: { value: FilterStatus; label: string }[] = [
  { value: "all", label: "Tất cả" },
  { value: "pending", label: ORDER_STATUS_LABELS.pending },
  { value: "confirmed", label: ORDER_STATUS_LABELS.confirmed },
  { value: "shipping", label: ORDER_STATUS_LABELS.shipping },
  { value: "completed", label: ORDER_STATUS_LABELS.completed },
  { value: "cancelled", label: ORDER_STATUS_LABELS.cancelled },
];

// hien thi danh sach lich su don hang va bo loc trang thai
export default function OrderHistoryPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [statusFilter, setStatusFilter] = useState<FilterStatus>("all");

  const orders = getOrdersByUser(user?.id);
  const filteredOrders =
    statusFilter === "all"
      ? orders
      : orders.filter((order) => order.status === statusFilter);

  const activeCount = orders.filter(
    (o) => o.status === "pending" || o.status === "confirmed" || o.status === "shipping",
  ).length;
  const completedTotal = orders
    .filter((o) => o.status === "completed")
    .reduce((sum, o) => sum + o.total, 0);

  return (
    <main className="py-4">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
          <div>
            <h1 className="h3 mb-1">
              {isAuthenticated && user
                ? `Đơn hàng của ${user.fullName}`
                : "Lịch sử đơn hàng"}
            </h1>
            <p className="text-muted mb-0">
              Theo dõi trạng thái các đơn hàng sơn đã đặt
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline-primary btn-sm"
            onClick={() => navigate("/cart")}
          >
            Quay lại giỏ hàng
          </button>
        </div>

        {!isAuthenticated && (
          <div className="alert alert-info d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <span className="small">
              Bạn đang xem đơn hàng khách. Đăng nhập để quản lý đơn hàng theo tài khoản cá nhân.
            </span>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={() => navigate("/login")}
            >
              Đăng nhập
            </button>
          </div>
        )}

        <div className="row g-3 mb-4">
          <div className="col-sm-4">
            <div className="card shadow-sm">
              <div className="card-body py-2 px-3">
                <div className="small text-muted">Tổng số đơn</div>
                <strong className="fs-5">{orders.length}</strong>
              </div>
            </div>
          </div>
          <div className="col-sm-4">
            <div className="card shadow-sm">
              <div className="card-body py-2 px-3">
                <div className="small text-muted">Đang xử lý / giao</div>
                <strong className="fs-5 text-primary">{activeCount}</strong>
              </div>
            </div>
          </div>
          <div className="col-sm-4">
            <div className="card shadow-sm">
              <div className="card-body py-2 px-3">
                <div className="small text-muted">Đã chi tiêu (hoàn thành)</div>
                <strong className="fs-5 text-success">
                  {formatMoney(completedTotal)}
                </strong>
              </div>
            </div>
          </div>
        </div>

        <div className="d-flex flex-wrap gap-2 mb-4">
          {FILTER_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`btn btn-sm ${
                statusFilter === option.value
                  ? "btn-primary"
                  : "btn-outline-secondary"
              }`}
              onClick={() => setStatusFilter(option.value)}
            >
              {option.label} (
              {option.value === "all"
                ? orders.length
                : orders.filter((o) => o.status === option.value).length}
              )
            </button>
          ))}
        </div>

        {filteredOrders.length === 0 ? (
          <div className="card shadow-sm text-center py-5">
            <div className="card-body">
              <p className="text-muted mb-0">
                Không có đơn hàng nào ở trạng thái này.
              </p>
            </div>
          </div>
        ) : (
          <div className="d-flex flex-column gap-3">
            {filteredOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onViewDetail={(id) => navigate(`/orders/${id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
