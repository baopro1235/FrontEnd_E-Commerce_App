import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import PaintCoverageEstimator from "../components/cart/PaintCoverageEstimator";
import { useCart } from "../contexts/CartContext";
import { availableCoupons } from "../data/coupons";
import { fetchCoupons } from "../services/couponService";
import { getCartItemKey } from "../types/cart";
import type { Coupon } from "../types/cart";
import { formatMoney } from "../utils/format";

// icon thùng rác cho nút xóa sản phẩm
function TrashIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      fill="currentColor"
      viewBox="0 0 16 16"
      aria-hidden="true"
    >
      <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" />
      <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" />
    </svg>
  );
}

// hien thi anh san pham son hoac fallback khi loi anh
function PaintThumbnail({
  image,
  name,
  volume,
}: {
  image?: string;
  name: string;
  volume: string;
}) {
  const [src, setSrc] = useState<string | undefined>(image);

  if (!src) {
    return (
      <div className="paint-placeholder flex-shrink-0" aria-hidden="true">
        <span>SƠN</span>
        <small>{volume}</small>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      className="paint-thumbnail flex-shrink-0"
      onError={() => {
        if (src.endsWith(".jpg")) {
          setSrc(src.replace(".jpg", ".svg"));
        } else {
          setSrc(undefined);
        }
      }}
    />
  );
}

interface CartPageProps {
  onProceedToCheckout?: () => void;
}

// hiển thị giỏ hàng và xử lý thao tác sản phẩm
export default function CartPage({ onProceedToCheckout }: CartPageProps) {
  const {
    items,
    selectedItems,
    selectedQuantity,
    selectedSubtotal,
    isAllSelected,
    appliedCoupon,
    discountAmount,
    finalTotal,
    storageError,
    isItemSelected,
    toggleItemSelection,
    toggleSelectAll,
    updateQuantity,
    removeItem,
    applyCoupon,
    removeCoupon,
    removeSelectedItems,
    resetSampleCart,
  } = useCart();

  const [coupons, setCoupons] = useState<Coupon[]>(availableCoupons);
  const [couponInput, setCouponInput] = useState("");
  const [checkingCoupon, setCheckingCoupon] = useState(false);
  const [couponFeedback, setCouponFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  useEffect(() => {
    let isMounted = true;
    fetchCoupons().then((data) => {
      if (isMounted) {
        setCoupons(data);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // xử lý áp dụng mã giảm giá bất đồng bộ có trang thái chờ
  async function handleApplyCoupon(event: FormEvent) {
    event.preventDefault();
    setCheckingCoupon(true);
    try {
      const result = await applyCoupon(couponInput);
      setCouponFeedback(result);
    } finally {
      setCheckingCoupon(false);
    }
  }

  function handleRemoveCoupon() {
    removeCoupon();
    setCouponInput("");
    setCouponFeedback(null);
  }

  const isCouponBelowMinOrder =
    appliedCoupon !== null && selectedSubtotal < appliedCoupon.minOrder;

  return (
    <main className="cart-page py-4">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
          <div>
            <h1 className="h3 mb-1">Giỏ hàng</h1>
            <p className="text-muted mb-0">
              Chọn các sản phẩm sơn bạn muốn đặt hàng
            </p>
          </div>
          <span className="badge text-bg-light border fs-6 fw-normal">
            {items.length} sản phẩm trong giỏ
          </span>
        </div>

        {storageError && (
          <div className="alert alert-warning" role="alert">
            {storageError}
          </div>
        )}

        {items.length === 0 ? (
          <div className="card text-center py-5 shadow-sm">
            <div className="card-body">
              <p className="fs-5 text-muted mb-2">
                Giỏ hàng của bạn đang trống
              </p>
              <small className="text-muted d-block mb-3">
                Bạn có thể kiểm tra các đơn đã đặt ở mục Lịch sử đơn hàng hoặc khôi phục giỏ mẫu.
              </small>
              <button
                type="button"
                className="btn btn-outline-primary btn-sm"
                onClick={resetSampleCart}
              >
                Khôi phục sản phẩm mẫu
              </button>
            </div>
          </div>
        ) : (
          <div className="row g-4 align-items-start">
            <section className="col-lg-8" aria-label="sản phẩm trong giỏ">
              <div className="card shadow-sm mb-3">
                <div className="card-body py-2 px-3 d-flex justify-content-between align-items-center">
                  <div className="form-check mb-0">
                    <input
                      id="select-all-cart"
                      className="form-check-input"
                      type="checkbox"
                      checked={isAllSelected}
                      onChange={toggleSelectAll}
                    />
                    <label
                      className="form-check-label fw-medium"
                      htmlFor="select-all-cart"
                    >
                      Chọn tất cả ({items.length} sản phẩm)
                    </label>
                  </div>
                  <div className="d-flex align-items-center gap-3">
                    <small className="text-muted">
                      Đã chọn: {selectedItems.length} sản phẩm
                    </small>
                    {selectedItems.length > 0 && (
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm py-0"
                        onClick={removeSelectedItems}
                      >
                        Xóa đã chọn
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="d-flex flex-column gap-3">
                {items.map((item) => {
                  const itemKey = getCartItemKey(item);
                  const checked = isItemSelected(item);

                  return (
                    <article
                      className={`card shadow-sm cart-item-card ${checked ? "border-primary-subtle" : ""}`}
                      key={itemKey}
                    >
                      <div className="card-body">
                        <div className="d-flex align-items-start gap-3">
                          <div className="form-check pt-1">
                            <input
                              id={`select-${itemKey}`}
                              className="form-check-input"
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleItemSelection(item)}
                              aria-label={`Chọn ${item.name}`}
                            />
                          </div>

                          <PaintThumbnail
                            key={item.image ?? itemKey}
                            image={item.image}
                            name={item.name}
                            volume={item.volume}
                          />

                          <div className="flex-grow-1 min-w-0">
                            <div className="d-flex justify-content-between align-items-start gap-2">
                              <div>
                                <h2 className="h6 mb-1">{item.name}</h2>
                                <p className="text-muted small mb-1">
                                  Thương hiệu: <strong>{item.brand}</strong>
                                </p>
                                <p className="text-muted small mb-2">
                                  Dung tích: {item.volume} · Màu: {item.color}
                                </p>
                              </div>

                              <button
                                type="button"
                                className="btn btn-outline-danger btn-sm d-inline-flex align-items-center justify-content-center"
                                aria-label={`Xóa ${item.name}`}
                                title="Xóa sản phẩm"
                                onClick={() => removeItem(item)}
                              >
                                <TrashIcon />
                              </button>
                            </div>

                            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-2">
                              <div className="d-flex align-items-center gap-2">
                                <span className="small text-muted">
                                  Đơn giá: {formatMoney(item.price)}
                                </span>
                              </div>

                              <div className="d-flex align-items-center gap-3">
                                <div
                                  className="input-group input-group-sm quantity-group"
                                  role="group"
                                  aria-label={`số lượng ${item.name} ${item.volume} ${item.color}`}
                                >
                                  <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    aria-label="giảm số lượng"
                                    disabled={item.quantity <= 1}
                                    onClick={() => updateQuantity(item, item.quantity - 1)}
                                  >
                                    −
                                  </button>
                                  <input
                                    type="number"
                                    min={1}
                                    max={999}
                                    className="form-control text-center quantity-input"
                                    aria-label={`nhập số lượng ${item.name}`}
                                    value={item.quantity}
                                    onFocus={(e) => e.currentTarget.select()}
                                    onChange={(e) => {
                                      const next = Number.parseInt(
                                        e.target.value,
                                        10,
                                      );
                                      if (
                                        Number.isSafeInteger(next) &&
                                        next >= 1 &&
                                        next <= 999
                                      ) {
                                        updateQuantity(item, next);
                                      }
                                    }}
                                  />
                                  <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    aria-label="tăng số lượng"
                                    onClick={() => updateQuantity(item, item.quantity + 1)}
                                  >
                                    +
                                  </button>
                                </div>

                                <strong className="text-primary item-line-total text-end">
                                  {formatMoney(item.price * item.quantity)}
                                </strong>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <PaintCoverageEstimator items={selectedItems} />
            </section>

            <aside className="col-lg-4">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h2 className="h5 mb-3">Tóm tắt đơn hàng</h2>

                  <form className="mb-3" onSubmit={handleApplyCoupon}>
                    <label htmlFor="coupon-code" className="form-label small fw-medium">
                      Mã giảm giá
                    </label>
                    <div className="input-group input-group-sm">
                      <input
                        id="coupon-code"
                        type="text"
                        className="form-control"
                        placeholder="Nhập mã (VD: SON10)"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                      />
                      <button
                        type="submit"
                        className="btn btn-outline-primary"
                        disabled={checkingCoupon}
                      >
                        {checkingCoupon ? "Đang kiểm tra..." : "Áp dụng"}
                      </button>
                    </div>

                    <div className="d-flex flex-wrap gap-1 mt-2">
                      {coupons.map((coupon) => (
                        <button
                          key={coupon.code}
                          type="button"
                          className="btn btn-light btn-sm border py-0 px-2 coupon-chip"
                          onClick={() => setCouponInput(coupon.code)}
                          title={coupon.description}
                        >
                          {coupon.code}
                        </button>
                      ))}
                    </div>

                    {couponFeedback && (
                      <div
                        className={`small mt-2 ${couponFeedback.ok ? "text-success" : "text-danger"}`}
                        role="status"
                      >
                        {couponFeedback.message}
                      </div>
                    )}

                    {appliedCoupon && (
                      <div className="d-flex justify-content-between align-items-center bg-light border rounded px-2 py-1 mt-2 small">
                        <span>
                          Đang dùng: <strong>{appliedCoupon.code}</strong>
                        </span>
                        <button
                          type="button"
                          className="btn btn-link btn-sm text-danger p-0 text-decoration-none"
                          onClick={handleRemoveCoupon}
                        >
                          Gỡ mã
                        </button>
                      </div>
                    )}

                    {isCouponBelowMinOrder && appliedCoupon && (
                      <div className="text-warning-emphasis small mt-1">
                        Cần chọn tối thiểu {formatMoney(appliedCoupon.minOrder)} để áp dụng mã{" "}
                        {appliedCoupon.code}.
                      </div>
                    )}
                  </form>

                  <hr />

                  <div className="d-flex justify-content-between mb-2 small">
                    <span className="text-muted">Số lượng đã chọn</span>
                    <span>{selectedQuantity} sản phẩm</span>
                  </div>

                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Tạm tính</span>
                    <span>{formatMoney(selectedSubtotal)}</span>
                  </div>

                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Giảm giá</span>
                    <span className={discountAmount > 0 ? "text-success fw-medium" : "text-muted"}>
                      {discountAmount > 0 ? `−${formatMoney(discountAmount)}` : formatMoney(0)}
                    </span>
                  </div>

                  <hr />

                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="fw-semibold">Tổng cộng</span>
                    <strong className="fs-5 text-primary">
                      {formatMoney(finalTotal)}
                    </strong>
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary w-100"
                    disabled={selectedItems.length === 0}
                    onClick={onProceedToCheckout}
                  >
                    Tiến hành thanh toán ({selectedItems.length})
                  </button>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
