import { useState } from "react";
import { useNavigate } from "react-router";
import OrderCard from "../components/orders/OrderCard";
import { getOrders } from "../data/orders";
import { ORDER_STATUS_LABELS } from "../types/order";
import type { OrderStatus } from "../types/order";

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
  const [statusFilter, setStatusFilter] = useState<FilterStatus>("all");

  const orders = getOrders();
  const filteredOrders =
    statusFilter === "all"
      ? orders
      : orders.filter((order) => order.status === statusFilter);

  return (
    <main className="py-4">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
          <div>
            <h1 className="h3 mb-1">Lịch sử đơn hàng</h1>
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
