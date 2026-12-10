import { useState } from "react";
import type { FormEvent } from "react";
import OrderSummary from "../components/checkout/OrderSummary";
import PaymentMethodSection from "../components/checkout/PaymentMethodSection";
import ShippingForm from "../components/checkout/ShippingForm";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../contexts/CartContext";
import { submitOrder } from "../services/orderService";
import type { UserAddress } from "../features/auth/auth.schema";
import type {
  Order,
  PaymentMethod,
  ShippingInfo,
  ShippingMethod,
} from "../types/order";
import {
  hasShippingErrors,
  validateShippingInfo,
} from "../utils/checkoutValidation";
import type { ShippingErrors } from "../utils/checkoutValidation";

const FREE_SHIPPING_THRESHOLD = 1000000;
const STANDARD_SHIPPING_FEE = 30000;
const EXPRESS_SHIPPING_FEE = 50000;

interface CheckoutPageProps {
  onBackToCart: () => void;
  onOrderCreated?: (order: Order) => void;
}

export default function CheckoutPage({
  onBackToCart,
  onOrderCreated,
}: CheckoutPageProps) {
  const {
    selectedItems,
    selectedQuantity,
    selectedSubtotal,
    appliedCoupon,
    discountAmount,
    finalTotal,
    clearSelectedItems,
  } = useCart();

  const { user } = useAuth();
  const defaultAddress =
    user?.addresses.find((addr) => addr.isDefault) ?? user?.addresses[0];

  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>(() => ({
    fullName: user?.fullName ?? "",
    phone: user?.phone ?? "",
    address: defaultAddress?.street ?? "",
    note: "",
  }));
  const [selectedAddressId, setSelectedAddressId] = useState<string>(
    defaultAddress?.id ?? "",
  );
  const [errors, setErrors] = useState<ShippingErrors>({});
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>("standard");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const shippingFee =
    selectedItems.length === 0
      ? 0
      : shippingMethod === "express"
        ? EXPRESS_SHIPPING_FEE
        : selectedSubtotal >= FREE_SHIPPING_THRESHOLD
          ? 0
          : STANDARD_SHIPPING_FEE;
  const orderTotal = finalTotal + shippingFee;

  function handleShippingChange(nextInfo: ShippingInfo) {
    setShippingInfo(nextInfo);
    if (hasShippingErrors(errors)) {
      setErrors(validateShippingInfo(nextInfo));
    }
  }

  function handleSelectSavedAddress(addr: UserAddress) {
    setSelectedAddressId(addr.id);
    const nextInfo = { ...shippingInfo, address: addr.street };
    setShippingInfo(nextInfo);
    if (hasShippingErrors(errors)) {
      setErrors(validateShippingInfo(nextInfo));
    }
  }

  // gửi đơn hàng qua api và xóa sản phẩm đã đat khỏi giỏ
  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nextErrors = validateShippingInfo(shippingInfo);
    setErrors(nextErrors);
    if (hasShippingErrors(nextErrors)) return;

    setSubmitting(true);
    setSubmitError("");
    try {
      const created = await submitOrder({
        userId: user?.id ?? "guest",
        items: selectedItems,
        shippingInfo,
        shippingMethod,
        paymentMethod,
        couponCode: appliedCoupon ? appliedCoupon.code : null,
        subtotal: selectedSubtotal,
        discount: discountAmount,
        shippingFee,
        total: orderTotal,
      });

      clearSelectedItems();
      if (onOrderCreated) {
        onOrderCreated(created);
      }
    } catch {
      setSubmitError("Không thể đặt hàng lúc này, vui lòng thử lại.");
    } finally {
      setSubmitting(false);
    }
  }

  if (selectedItems.length === 0) {
    return (
      <main className="py-4">
        <div className="container">
          <div className="card shadow-sm text-center py-5">
            <div className="card-body">
              <h1 className="h4 mb-2">Chưa có sản phẩm để thanh toán</h1>
              <p className="text-muted mb-3">
                Vui lòng quay lại giỏ hàng và chọn ít nhất một sản phẩm sơn.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={onBackToCart}
              >
                Quay lại giỏ hàng
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="py-4">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
          <div>
            <h1 className="h3 mb-1">Thanh toán đơn hàng</h1>
            <p className="text-muted mb-0">
              Nhập thông tin giao hàng và chọn phương thức thanh toán
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            onClick={onBackToCart}
          >
            ← Quay lại giỏ hàng
          </button>
        </div>

        {submitError && (
          <div className="alert alert-danger" role="alert">
            {submitError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-4 align-items-start">
            <div className="col-lg-7 d-flex flex-column gap-3">
              <ShippingForm
                shippingInfo={shippingInfo}
                errors={errors}
                onChange={handleShippingChange}
                savedAddresses={user?.addresses ?? []}
                selectedAddressId={selectedAddressId}
                onSelectAddress={handleSelectSavedAddress}
              />

              <section className="card shadow-sm">
                <div className="card-body">
                  <h2 className="h5 mb-3">Hình thức giao hàng</h2>
                  <div className="d-flex flex-column gap-2">
                    <label className="border rounded p-3 d-flex justify-content-between align-items-center gap-2 cursor-pointer">
                      <span className="d-flex align-items-center gap-2">
                        <input
                          className="form-check-input mt-0"
                          type="radio"
                          name="shippingMethod"
                          checked={shippingMethod === "standard"}
                          onChange={() => setShippingMethod("standard")}
                        />
                        <span>
                          <span className="fw-medium d-block">Giao hàng tiêu chuẩn (2–3 ngày)</span>
                          <small className="text-muted">Miễn phí cho đơn từ 1.000.000đ</small>
                        </span>
                      </span>
                      <span className="fw-medium">
                        {selectedSubtotal >= FREE_SHIPPING_THRESHOLD ? "Miễn phí" : "30.000 ₫"}
                      </span>
                    </label>

                    <label className="border rounded p-3 d-flex justify-content-between align-items-center gap-2 cursor-pointer">
                      <span className="d-flex align-items-center gap-2">
                        <input
                          className="form-check-input mt-0"
                          type="radio"
                          name="shippingMethod"
                          checked={shippingMethod === "express"}
                          onChange={() => setShippingMethod("express")}
                        />
                        <span>
                          <span className="fw-medium d-block">Giao nhanh nội thành (trong ngày)</span>
                          <small className="text-muted">Ưu tiên giao sớm các thùng sơn</small>
                        </span>
                      </span>
                      <span className="fw-medium">50.000 ₫</span>
                    </label>
                  </div>
                </div>
              </section>

              <PaymentMethodSection
                paymentMethod={paymentMethod}
                onChange={setPaymentMethod}
              />
            </div>

            <aside className="col-lg-5">
              <OrderSummary
                items={selectedItems}
                totalQuantity={selectedQuantity}
                subtotal={selectedSubtotal}
                couponCode={appliedCoupon ? appliedCoupon.code : null}
                discountAmount={discountAmount}
                shippingFee={shippingFee}
                orderTotal={orderTotal}
                submitting={submitting}
              />
            </aside>
          </div>
        </form>
      </div>
    </main>
  );
}
