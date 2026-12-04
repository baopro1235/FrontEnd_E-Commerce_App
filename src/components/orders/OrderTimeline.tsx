import type { OrderStatus } from "../../types/order";

const TIMELINE_STEPS: { status: OrderStatus; label: string }[] = [
  { status: "pending", label: "Chờ xác nhận" },
  { status: "confirmed", label: "Đã xác nhận" },
  { status: "shipping", label: "Đang giao" },
  { status: "completed", label: "Hoàn thành" },
];

interface OrderTimelineProps {
  status: OrderStatus;
}

// hien thi thanh tien trinh trang thai don hang
export default function OrderTimeline({ status }: OrderTimelineProps) {
  if (status === "cancelled") {
    return (
      <section className="card shadow-sm mb-3">
        <div className="card-body">
          <div className="alert alert-secondary mb-0 small">
            Đơn hàng này đã bị hủy.
          </div>
        </div>
      </section>
    );
  }

  const activeIndex = TIMELINE_STEPS.findIndex((step) => step.status === status);

  return (
    <section className="card shadow-sm mb-3" aria-label="Tiến trình đơn hàng">
      <div className="card-body">
        <div className="row g-2 text-center">
          {TIMELINE_STEPS.map((step, index) => {
            const reached = index <= activeIndex;
            return (
              <div key={step.status} className="col-6 col-sm-3">
                <div className="d-flex flex-column align-items-center gap-1">
                  <span
                    className={`order-timeline-step-dot ${
                      reached
                        ? "bg-primary text-white"
                        : "bg-light text-muted border"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span
                    className={`small ${
                      reached ? "fw-medium text-primary" : "text-muted"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
