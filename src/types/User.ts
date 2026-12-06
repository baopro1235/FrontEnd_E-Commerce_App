export interface User {
    id: string | number;
    fullName: string;
    email: string;
    password?: string;
    phone?: string;
    role?: "customer" | "admin";
    createdAt?: string;
}

export interface Address {
    id: string | number;
    userId: string | number;
    receiverName: string;
    phone: string;
    address: string;
    isDefault?: boolean;
}

export interface OrderItem {
    id: string | number;
    name: string;
    price: number;
    quantity: number;
    image?: string;
}

export interface OrderRecord {
    id: string;
    userId?: string | number;
    fullName: string;
    phone: string;
    address: string;
    note?: string;
    paymentMethod: string;
    items: OrderItem[];
    totalAmount: number;
    status: "Đang xử lý" | "Đang giao" | "Hoàn thành" | "Đã hủy";
    createdAt: string;
}
