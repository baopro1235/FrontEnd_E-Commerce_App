import { ORDER_STATUS_LABELS } from "../../types/order";
import type { OrderStatus } from "../../types/order";

const STATUS_BADGE_CLASSES: Record<OrderStatus, string> = {
  pending: "text-bg-warning",
  confirmed: "text-bg-info",
  shipping: "text-bg-primary",
  completed: "text-bg-success",
  cancelled: "text-bg-secondary",
};

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

// hien thi nhan trang thai don hang
export default function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  return (
    <span className={`badge ${STATUS_BADGE_CLASSES[status]}`}>
      {ORDER_STATUS_LABELS[status]}
    </span>
  );
}
