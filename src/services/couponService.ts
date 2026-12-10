import axiosClient from "../api/axiosClient";
import { availableCoupons } from "../data/coupons";
import type { Coupon, CouponApplyResult } from "../types/cart";

// tải danh sách mã giảm giá từ server hoặc dùng dữ lieu mẫu
export async function fetchCoupons(): Promise<Coupon[]> {
  try {
    const response = await axiosClient.get<Coupon[]>("/coupons");
    if (Array.isArray(response.data) && response.data.length > 0) {
      return response.data;
    }
    return availableCoupons;
  } catch (err) {
    console.warn("Lỗi gọi API fetchCoupons, dùng dữ liệu mẫu:", err);
    return availableCoupons;
  }
}

// kiểm tra mã giảm giá hợp lệ và điều kien đơn tối thiểu
export async function validateCouponCode(
  code: string,
  selectedCount: number,
  selectedSubtotal: number,
): Promise<{ coupon: Coupon | null; result: CouponApplyResult }> {
  const normalized = code.trim().toUpperCase();
  if (!normalized) {
    return {
      coupon: null,
      result: { ok: false, message: "Vui lòng nhập mã giảm giá" },
    };
  }

  if (selectedCount === 0) {
    return {
      coupon: null,
      result: {
        ok: false,
        message: "Vui lòng chọn ít nhất 1 sản phẩm trước khi áp dụng mã",
      },
    };
  }

  const coupons = await fetchCoupons();
  const found = coupons.find((coupon) => coupon.code === normalized);

  if (!found) {
    return {
      coupon: null,
      result: { ok: false, message: "Mã giảm giá không hợp lệ hoặc đã hết hạn" },
    };
  }

  if (selectedSubtotal < found.minOrder) {
    return {
      coupon: null,
      result: {
        ok: false,
        message: `Đơn hàng cần tối thiểu ${found.minOrder.toLocaleString("vi-VN")} đ để dùng mã ${found.code}`,
      },
    };
  }

  return {
    coupon: found,
    result: {
      ok: true,
      message: `Đã áp dụng mã ${found.code}: ${found.description}`,
    },
  };
}
