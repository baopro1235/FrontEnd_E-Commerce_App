import type { Order } from "../../types/order";
import { formatMoney, formatOrderDate } from "../../utils/format";
import OrderStatusBadge from "./OrderStatusBadge";

interface OrderCardProps {
  order: Order;
  onViewDetail?: (orderId: string) => void;
  onReorder?: (order: Order) => void;
}

// the tom tat mot don hang trong danh sach
export default function OrderCard({
  order,
  onViewDetail,
  onReorder,
}: OrderCardProps) {
  const totalItems = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const firstItem = order.items[0];

  return (
    <article className="card shadow-sm">
      <div className="card-body">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
          <div>
            <strong className="me-2">{order.id}</strong>
            <small className="text-muted">
              {formatOrderDate(order.createdAt)}
            </small>
          </div>
          <OrderStatusBadge status={order.status} />
        </div>

        <div className="d-flex flex-wrap justify-content-between align-items-end gap-2">
          <div className="small text-muted">
            {firstItem && (
              <div>
                {firstItem.name} ({firstItem.volume}, {firstItem.color})
                {order.items.length > 1 && ` và ${order.items.length - 1} sản phẩm khác`}
              </div>
            )}
            <div>
              Tổng số lượng: {totalItems} · Người nhận: {order.shippingInfo.fullName}
            </div>
          </div>

          <div className="d-flex align-items-center gap-3">
            <div className="text-end">
              <div className="small text-muted">Tổng tiền</div>
              <strong className="text-primary">{formatMoney(order.total)}</strong>
            </div>
            {onReorder && (
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm"
                onClick={() => onReorder(order)}
              >
                Mua lại
              </button>
            )}
            {onViewDetail && (
              <button
                type="button"
                className="btn btn-outline-primary btn-sm"
                onClick={() => onViewDetail(order.id)}
              >
                Xem chi tiết
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
