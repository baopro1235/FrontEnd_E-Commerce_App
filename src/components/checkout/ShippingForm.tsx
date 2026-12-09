import type { UserAddress } from "../../features/auth/auth.schema";
import type { ShippingInfo } from "../../types/order";
import type { ShippingErrors } from "../../utils/checkoutValidation";

interface ShippingFormProps {
  shippingInfo: ShippingInfo;
  errors: ShippingErrors;
  onChange: (nextInfo: ShippingInfo) => void;
  savedAddresses?: UserAddress[];
  selectedAddressId?: string;
  onSelectAddress?: (address: UserAddress) => void;
}

// form nhap thong tin nguoi nhan hang
export default function ShippingForm({
  shippingInfo,
  errors,
  onChange,
  savedAddresses = [],
  selectedAddressId,
  onSelectAddress,
}: ShippingFormProps) {
  return (
    <section className="card shadow-sm">
      <div className="card-body">
        <h2 className="h5 mb-3">Thông tin giao hàng</h2>

        {savedAddresses.length > 0 && onSelectAddress && (
          <div className="mb-3">
            <div className="small text-muted mb-2">
              Chọn nhanh địa chỉ đã lưu:
            </div>
            <div className="d-flex flex-wrap gap-2">
              {savedAddresses.map((addr) => (
                <button
                  key={addr.id}
                  type="button"
                  className={`btn btn-sm ${
                    selectedAddressId === addr.id
                      ? "btn-primary"
                      : "btn-outline-secondary"
                  }`}
                  onClick={() => onSelectAddress(addr)}
                >
                  {addr.label}
                  {addr.isDefault ? " (Mặc định)" : ""}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="row g-3">
          <div className="col-md-6">
            <label htmlFor="checkout-fullname" className="form-label">
              Họ và tên <span className="text-danger">*</span>
            </label>
            <input
              id="checkout-fullname"
              type="text"
              className={`form-control ${errors.fullName ? "is-invalid" : ""}`}
              placeholder="Nguyễn Văn A"
              value={shippingInfo.fullName}
              onChange={(e) => onChange({ ...shippingInfo, fullName: e.target.value })}
            />
            {errors.fullName && (
              <div className="invalid-feedback">{errors.fullName}</div>
            )}
          </div>

          <div className="col-md-6">
            <label htmlFor="checkout-phone" className="form-label">
              Số điện thoại <span className="text-danger">*</span>
            </label>
            <input
              id="checkout-phone"
              type="tel"
              className={`form-control ${errors.phone ? "is-invalid" : ""}`}
              placeholder="0901234567"
              value={shippingInfo.phone}
              onChange={(e) => onChange({ ...shippingInfo, phone: e.target.value })}
            />
            {errors.phone && (
              <div className="invalid-feedback">{errors.phone}</div>
            )}
          </div>

          <div className="col-12">
            <label htmlFor="checkout-address" className="form-label">
              Địa chỉ nhận hàng <span className="text-danger">*</span>
            </label>
            <input
              id="checkout-address"
              type="text"
              className={`form-control ${errors.address ? "is-invalid" : ""}`}
              placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành"
              value={shippingInfo.address}
              onChange={(e) => onChange({ ...shippingInfo, address: e.target.value })}
            />
            {errors.address && (
              <div className="invalid-feedback">{errors.address}</div>
            )}
          </div>

          <div className="col-12">
            <label htmlFor="checkout-note" className="form-label">
              Ghi chú giao hàng
            </label>
            <textarea
              id="checkout-note"
              rows={2}
              className="form-control"
              placeholder="Ví dụ: Giao giờ hành chính, gọi trước khi giao..."
              value={shippingInfo.note}
              onChange={(e) => onChange({ ...shippingInfo, note: e.target.value })}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
