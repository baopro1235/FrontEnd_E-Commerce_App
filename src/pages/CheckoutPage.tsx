import { useState } from "react";
import type { FormEvent } from "react";
import OrderSummary from "../components/checkout/OrderSummary";
import PaymentMethodSection from "../components/checkout/PaymentMethodSection";
import ShippingForm from "../components/checkout/ShippingForm";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../contexts/CartContext";
import { createOrder } from "../data/orders";
import type { UserAddress } from "../features/auth/auth.schema";
import type { Order, PaymentMethod, ShippingInfo } from "../types/order";
import {
  hasShippingErrors,
  validateShippingInfo,
} from "../utils/checkoutValidation";
import type { ShippingErrors } from "../utils/checkoutValidation";

const FREE_SHIPPING_THRESHOLD = 1000000;
const STANDARD_SHIPPING_FEE = 30000;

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
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");

  const shippingFee =
    selectedItems.length === 0 || selectedSubtotal >= FREE_SHIPPING_THRESHOLD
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

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nextErrors = validateShippingInfo(shippingInfo);
    setErrors(nextErrors);
    if (hasShippingErrors(nextErrors)) return;

    const created = createOrder({
      userId: user?.id ?? "guest",
      items: selectedItems,
      shippingInfo,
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
              />
            </aside>
          </div>
        </form>
      </div>
    </main>
  );
}
