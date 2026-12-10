import { useCallback, useEffect, useState } from "react";
import {
  cancelOrderById,
  fetchOrderById,
  fetchOrdersByUser,
} from "../services/orderService";
import type { Order } from "../types/order";

// hook tải danh sách đơn hàng theo user có loading và xử lý loi
export function useOrders(userId?: string) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let isMounted = true;

    async function loadOrders() {
      try {
        const data = await fetchOrdersByUser(userId);
        if (!isMounted) return;
        setOrders(data);
        setError("");
      } catch {
        if (!isMounted) return;
        setError("Không thể tải danh sách đơn hàng, vui lòng thử lại.");
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadOrders();
    return () => {
      isMounted = false;
    };
  }, [userId, reloadKey]);

  const reload = useCallback(() => {
    setLoading(true);
    setError("");
    setReloadKey((k) => k + 1);
  }, []);

  return { orders, loading, error, reload };
}

// hook tải chi tiết đơn và hỗ trợ hủy đơn bang api
export function useOrderDetail(orderId?: string, userId?: string) {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(() => Boolean(orderId));
  const [error, setError] = useState("");
  const [cancelling, setCancelling] = useState(false);
  const [cancelError, setCancelError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!orderId) return;
    let isMounted = true;
    const targetId = orderId;

    async function loadDetail() {
      try {
        const data = await fetchOrderById(targetId, userId);
        if (!isMounted) return;
        setOrder(data);
        setError("");
      } catch {
        if (!isMounted) return;
        setError("Không thể tải chi tiết đơn hàng, vui lòng thử lại.");
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadDetail();
    return () => {
      isMounted = false;
    };
  }, [orderId, userId, reloadKey]);

  const reload = useCallback(() => {
    if (!orderId) return;
    setLoading(true);
    setError("");
    setReloadKey((k) => k + 1);
  }, [orderId]);

  // gọi api hủy đơn hàng khi đang chờ xác nhan
  async function cancelCurrentOrder(): Promise<boolean> {
    if (!order) return false;
    setCancelling(true);
    setCancelError("");
    try {
      const updated = await cancelOrderById(order.id, userId ?? "guest");
      if (!updated) {
        setCancelError("Không thể hủy đơn hàng này.");
        return false;
      }
      setOrder(updated);
      return true;
    } catch {
      setCancelError("Lỗi kết nối khi hủy đơn hàng, vui lòng thử lại.");
      return false;
    } finally {
      setCancelling(false);
    }
  }

  return {
    order: orderId ? order : null,
    loading: Boolean(orderId) && loading,
    error: orderId ? error : "",
    cancelling,
    cancelError,
    cancelCurrentOrder,
    reload,
  };
}
