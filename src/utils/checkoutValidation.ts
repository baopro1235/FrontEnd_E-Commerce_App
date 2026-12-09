import type { ShippingInfo } from "../types/order";

export interface ShippingErrors {
  fullName?: string;
  phone?: string;
  address?: string;
}

const PHONE_REGEX = /^(0|\+84)[0-9]{9}$/;

// kiem tra du lieu giao hang truoc khi dat don
export function validateShippingInfo(info: ShippingInfo): ShippingErrors {
  const errors: ShippingErrors = {};

  if (!info.fullName.trim()) {
    errors.fullName = "Vui lòng nhập họ và tên người nhận";
  } else if (info.fullName.trim().length < 2) {
    errors.fullName = "Họ và tên cần ít nhất 2 ký tự";
  }

  const normalizedPhone = info.phone.replace(/\s+/g, "");
  if (!normalizedPhone) {
    errors.phone = "Vui lòng nhập số điện thoại";
  } else if (!PHONE_REGEX.test(normalizedPhone)) {
    errors.phone = "Số điện thoại không hợp lệ (VD: 0901234567)";
  }

  if (!info.address.trim()) {
    errors.address = "Vui lòng nhập địa chỉ nhận hàng";
  } else if (info.address.trim().length < 8) {
    errors.address = "Địa chỉ quá ngắn, vui lòng ghi rõ số nhà và tên đường";
  }

  return errors;
}

export function hasShippingErrors(errors: ShippingErrors): boolean {
  return Boolean(errors.fullName || errors.phone || errors.address);
}
