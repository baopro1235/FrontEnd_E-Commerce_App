import { useState } from "react";
import { useNavigate } from "react-router";
import OrderCard from "../components/orders/OrderCard";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../contexts/CartContext";
import { useOrders } from "../hooks/useOrders";
import { ORDER_STATUS_LABELS } from "../types/order";
import type { Order, OrderStatus } from "../types/order";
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
  const { addToCart } = useCart();
  const [statusFilter, setStatusFilter] = useState<FilterStatus>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const { orders, loading, error, reload } = useOrders(user?.id);
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredOrders = orders.filter((order) => {
    const matchesStatus =
      statusFilter === "all" || order.status === statusFilter;
    if (!matchesStatus) return false;
    if (!normalizedQuery) return true;

    const matchesId = order.id.toLowerCase().includes(normalizedQuery);
    const matchesName = order.shippingInfo.fullName
      .toLowerCase()
      .includes(normalizedQuery);
    const matchesItem = order.items.some((item) =>
      item.name.toLowerCase().includes(normalizedQuery),
    );
    return matchesId || matchesName || matchesItem;
  });

  function handleReorder(order: Order) {
    order.items.forEach((item) => addToCart(item));
    navigate("/cart");
  }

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

        <div className="mb-3">
          <input
            type="search"
            className="form-control"
            placeholder="Tìm theo mã đơn (DH-...), tên người nhận hoặc tên sơn..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Tìm kiếm đơn hàng"
          />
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

        {error && (
          <div
            className="alert alert-danger d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3"
            role="alert"
          >
            <span>{error}</span>
            <button
              type="button"
              className="btn btn-sm btn-outline-danger"
              onClick={reload}
            >
              Thử lại
            </button>
          </div>
        )}

        {loading ? (
          <div className="card shadow-sm text-center py-5">
            <div className="card-body">
              <div className="spinner-border text-primary mb-2" role="status">
                <span className="visually-hidden">Đang tải...</span>
              </div>
              <p className="text-muted mb-0">Đang tải danh sách đơn hàng...</p>
            </div>
          </div>
        ) : filteredOrders.length === 0 ? (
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
                onReorder={handleReorder}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
