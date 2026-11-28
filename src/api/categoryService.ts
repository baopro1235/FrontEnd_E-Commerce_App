import axiosClient from "./axiosClient";
import type { Category } from "../types/Category";

export const fallbackCategories: Category[] = [
    {
        id: "1",
        name: "Sơn nội thất",
        slug: "son-noi-that",
        description: "Làm đẹp không gian bên trong với màng sơn mịn, dễ lau chùi và an toàn sức khỏe.",
        color: "interior",
        label: "INTERIOR",
        image: "/images/interior-paint.svg",
        productCount: 12,
    },
    {
        id: "2",
        name: "Sơn ngoại thất",
        slug: "son-ngoai-that",
        description: "Bảo vệ vẻ đẹp bên ngoài công trình với khả năng chống thấm, chống tia UV và bền màu.",
        color: "exterior",
        label: "EXTERIOR",
        image: "/images/exterior-paint.svg",
        productCount: 8,
    },
    {
        id: "3",
        name: "Sơn lót",
        slug: "son-lot",
        description: "Tăng độ bám dính cho bề mặt, kháng kiềm vượt trội và ngăn ngừa hiện tượng ố vàng.",
        color: "primer",
        label: "PRIMER",
        image: "/images/primer-paint.svg",
        productCount: 6,
    },
    {
        id: "4",
        name: "Sơn chuyên dụng",
        slug: "son-chuyen-dung",
        description: "Giải pháp bảo vệ bề mặt kim loại, gỗ và bê tông với tính năng chống rỉ và chịu mài mòn.",
        color: "special",
        label: "SPECIAL",
        image: "/images/anti-rust-paint.svg",
        productCount: 5,
    },
];

// Lấy danh sách toàn bộ danh mục từ API
export const getCategories = async (): Promise<Category[]> => {
    try {
        const response = await axiosClient.get<Category[]>("/categories");
        if (Array.isArray(response.data) && response.data.length > 0) {
            return response.data;
        }
        return fallbackCategories;
    } catch (err) {
        console.warn("Lỗi gọi API getCategories, dùng dữ liệu dự phòng:", err);
        return fallbackCategories;
    }
};

// Lấy danh mục theo Slug
export const getCategoryBySlug = async (slug: string): Promise<Category | null> => {
    try {
        const response = await axiosClient.get<Category[]>(`/categories?slug=${encodeURIComponent(slug)}`);
        if (Array.isArray(response.data) && response.data.length > 0) {
            return response.data[0];
        }
    } catch {
        // Fallback
    }
    const found = fallbackCategories.find((c) => c.slug === slug || String(c.id) === String(slug));
    return found || null;
};
