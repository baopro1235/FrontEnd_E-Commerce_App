import axios from "axios";
import axiosClient from "../api/axiosClient";
import {
  cancelOrder,
  createOrder,
  getOrderByIdForUser,
  getOrdersByUser,
} from "../data/orders";
import type { CreateOrderInput } from "../data/orders";
import type { Order } from "../types/order";

function generateOrderId(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const suffix = String(Math.floor(100 + Math.random() * 900));
  return `DH-${y}${m}${d}-${suffix}`;
}

// tạo payload đơn hang chuẩn bị gửi lên server
function buildOrderPayload(input: CreateOrderInput): Order {
  return {
    id: generateOrderId(),
    userId: input.userId ?? "guest",
    createdAt: new Date().toISOString(),
    items: input.items.map((item) => ({ ...item })),
    shippingInfo: {
      fullName: input.shippingInfo.fullName.trim(),
      phone: input.shippingInfo.phone.trim(),
      address: input.shippingInfo.address.trim(),
      note: input.shippingInfo.note.trim(),
    },
    shippingMethod: input.shippingMethod ?? "standard",
    paymentMethod: input.paymentMethod,
    couponCode: input.couponCode,
    subtotal: input.subtotal,
    discount: input.discount,
    shippingFee: input.shippingFee,
    total: input.total,
    status: "pending",
  };
}

function sortOrdersNewest(orders: Order[]): Order[] {
  return [...orders].sort(
    (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
  );
}

// lấy danh sách đơn hang theo tài khoản, lỗi server thì fallback local
export async function fetchOrdersByUser(userId?: string): Promise<Order[]> {
  const targetUserId = userId ?? "guest";

  try {
    const response = await axiosClient.get<Order[]>("/orders", {
      params: { userId: targetUserId },
    });
    const list = Array.isArray(response.data) ? response.data : [];
    const filtered = list.filter(
      (order) => (order.userId ?? "guest") === targetUserId,
    );
    return sortOrdersNewest(filtered);
  } catch (err) {
    console.warn("Lỗi gọi API fetchOrdersByUser, dùng dữ liệu dự phòng:", err);
    return sortOrdersNewest(getOrdersByUser(userId));
  }
}

// tìm chi tiết đơn hàng theo mã và kiểm tra đung user
export async function fetchOrderById(
  orderId: string,
  userId?: string,
): Promise<Order | null> {
  const targetUserId = userId ?? "guest";

  try {
    const response = await axiosClient.get<Order>(
      `/orders/${encodeURIComponent(orderId)}`,
    );
    if ((response.data.userId ?? "guest") !== targetUserId) {
      return null;
    }
    return response.data;
  } catch (err) {
    if (axios.isAxiosError(err) && err.response?.status === 404) {
      return null;
    }
    console.warn("Lỗi gọi API fetchOrderById, dùng dữ liệu dự phòng:", err);
    return getOrderByIdForUser(orderId, userId) ?? null;
  }
}

// gửi yêu cầu tạo đơn hàng mới lên server, lỗi thì lưu tam local
export async function submitOrder(input: CreateOrderInput): Promise<Order> {
  const payload = buildOrderPayload(input);

  try {
    const response = await axiosClient.post<Order>("/orders", payload);
    return response.data;
  } catch (err) {
    console.warn("Lỗi gọi API submitOrder, lưu tạm local:", err);
    return createOrder(input);
  }
}

// gửi lệnh hủy đơn hàng đang chờ xác nhan bằng PATCH
export async function cancelOrderById(
  orderId: string,
  userId?: string,
): Promise<Order | null> {
  const targetUserId = userId ?? "guest";

  try {
    const existingRes = await axiosClient.get<Order>(
      `/orders/${encodeURIComponent(orderId)}`,
    );
    const existing = existingRes.data;
    if (
      (existing.userId ?? "guest") !== targetUserId ||
      existing.status !== "pending"
    ) {
      return null;
    }

    const patchRes = await axiosClient.patch<Order>(
      `/orders/${encodeURIComponent(orderId)}`,
      { status: "cancelled" },
    );
    return patchRes.data;
  } catch (err) {
    if (axios.isAxiosError(err) && err.response?.status === 404) {
      return null;
    }
    console.warn("Lỗi gọi API cancelOrderById, dùng fallback local:", err);
    return cancelOrder(orderId, targetUserId) ?? null;
  }
}
