import axiosClient from "./axiosClient";
import type { User, Address, OrderRecord } from "../types/User";

// Dữ liệu mẫu dự phòng
export const fallbackUsers: User[] = [
    {
        id: "1",
        fullName: "Nguyễn Văn Bảo",
        email: "baopro@gmail.com",
        password: "123",
        phone: "0987654321",
        role: "customer",
        createdAt: "2026-11-20T10:00:00Z",
    },
];

export const fallbackAddresses: Address[] = [
    {
        id: "1",
        userId: "1",
        receiverName: "Nguyễn Văn Bảo",
        phone: "0987654321",
        address: "Số 45, Đường Lê Lợi, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh",
        isDefault: true,
    },
];

// Đăng nhập
export const loginApi = async (email: string, password: string): Promise<User | null> => {
    try {
        const response = await axiosClient.get<User[]>(
            `/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
        );
        if (Array.isArray(response.data) && response.data.length > 0) {
            return response.data[0];
        }
    } catch (err) {
        console.warn("Lỗi gọi API đăng nhập, dùng fallback:", err);
    }

    // Fallback local check
    const matched = fallbackUsers.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    return matched || null;
};

// Đăng ký tài khoản
export const registerApi = async (userData: Omit<User, "id">): Promise<User> => {
    try {
        const response = await axiosClient.post<User>("/users", {
            ...userData,
            role: "customer",
            createdAt: new Date().toISOString(),
        });
        if (response.data) {
            return response.data;
        }
    } catch (err) {
        console.warn("Lỗi gọi API đăng ký, tạo giả lập:", err);
    }

    const newUser: User = {
        ...userData,
        id: "u-" + Date.now(),
        role: "customer",
        createdAt: new Date().toISOString(),
    };
    return newUser;
};

// Lấy danh sách địa chỉ của người dùng
export const getAddressesByUserId = async (userId: string | number): Promise<Address[]> => {
    try {
        const response = await axiosClient.get<Address[]>(`/addresses?userId=${userId}`);
        if (Array.isArray(response.data) && response.data.length > 0) {
            return response.data;
        }
    } catch {
        // Fallback
    }
    return fallbackAddresses.filter((a) => String(a.userId) === String(userId));
};

// Thêm địa chỉ mới
export const addAddressApi = async (addressData: Omit<Address, "id">): Promise<Address> => {
    try {
        const response = await axiosClient.post<Address>("/addresses", addressData);
        if (response.data) return response.data;
    } catch {
        // Fallback
    }
    return {
        ...addressData,
        id: "addr-" + Date.now(),
    };
};

// Lấy lịch sử đơn hàng
export const getOrdersByUserId = async (userId: string | number): Promise<OrderRecord[]> => {
    try {
        const response = await axiosClient.get<OrderRecord[]>(`/orders?userId=${userId}`);
        if (Array.isArray(response.data)) {
            return response.data;
        }
    } catch {
        // Fallback local storage
    }
    try {
        const local = localStorage.getItem(`paint_shop_orders_${userId}`);
        return local ? JSON.parse(local) : [];
    } catch {
        return [];
    }
};

// Lưu đơn hàng
export const saveOrderApi = async (order: OrderRecord): Promise<void> => {
    try {
        await axiosClient.post("/orders", order);
    } catch {
        // Fallback lưu vào localStorage
    }
    if (order.userId) {
        try {
            const key = `paint_shop_orders_${order.userId}`;
            const existing = JSON.parse(localStorage.getItem(key) || "[]");
            localStorage.setItem(key, JSON.stringify([order, ...existing]));
        } catch (err) {
            console.error("Lỗi lưu đơn hàng vào localStorage:", err);
        }
    }
};
