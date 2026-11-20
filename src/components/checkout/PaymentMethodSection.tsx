import type { PaymentMethod } from "../../types/order";

interface PaymentMethodSectionProps {
  paymentMethod: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
}

// chon phuong thuc thanh toan khi dat hang
export default function PaymentMethodSection({
  paymentMethod,
  onChange,
}: PaymentMethodSectionProps) {
  return (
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
              onChange={() => onChange("cod")}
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
              onChange={() => onChange("bank_transfer")}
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
  );
}
