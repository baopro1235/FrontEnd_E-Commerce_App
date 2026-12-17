import type {
    ColorComboPreset,
    ColorToneFilter,
    PaintColor,
    RoomZoneColors,
    RoomZoneKey,
} from "../types/paintColor";

export const ZONE_LABELS: Record<RoomZoneKey, string> = {
    mainWall: "Tường chính",
    accentWall: "Tường điểm nhấn",
    ceiling: "Trần nhà",
};

export const TONE_FILTER_OPTIONS: { value: ColorToneFilter; label: string }[] = [
    { value: "all", label: "Tất cả" },
    { value: "neutral", label: "Trung tính" },
    { value: "warm", label: "Tông ấm" },
    { value: "cool", label: "Tông mát" },
    { value: "pastel", label: "Pastel" },
];

export const PAINT_COLORS: PaintColor[] = [
    // Tông trung tính (3 màu)
    {
        id: "n-01",
        code: "PS-N01",
        name: "Trắng Sứ Tinh Khôi",
        hex: "#F8FAFC",
        tone: "neutral",
        description: "Sắc trắng sáng sạch sẽ, giúp mở rộng không gian và làm nổi bật nội thất.",
    },
    {
        id: "n-02",
        code: "PS-N02",
        name: "Kem Sữa Dịu Nhẹ",
        hex: "#F3EDE2",
        tone: "neutral",
        description: "Tông kem ấm nhẹ nhàng, dễ phối với đồ gỗ và ánh sáng vàng.",
    },
    {
        id: "n-03",
        code: "PS-N03",
        name: "Xám Khói Hiện Đại",
        hex: "#94A3B8",
        tone: "neutral",
        description: "Gam xám trung tính sang trọng, phù hợp phong cách tối giản.",
    },

    // Tông ấm (3 màu)
    {
        id: "w-01",
        code: "PS-W01",
        name: "Vàng Cát Ấm Áp",
        hex: "#E6C79C",
        tone: "warm",
        description: "Mang lại cảm giác gần gũi, sáng sủa và tràn đầy năng lượng cho phòng khách.",
    },
    {
        id: "w-02",
        code: "PS-W02",
        name: "Cam Đất Terracotta",
        hex: "#D97757",
        tone: "warm",
        description: "Điểm nhấn cá tính, ấm cúng và rất nổi bật cho mảng tường sau sofa.",
    },
    {
        id: "w-03",
        code: "PS-W03",
        name: "Nâu Cà Phê Nhạt",
        hex: "#B08968",
        tone: "warm",
        description: "Tông nâu trầm thanh lịch, tạo chiều sâu vững chãi cho không gian.",
    },

    // Tông mát (3 màu)
    {
        id: "c-01",
        code: "PS-C01",
        name: "Xanh Biển Dịu Mát",
        hex: "#7FB3D5",
        tone: "cool",
        description: "Gợi cảm giác thoáng đãng, thư giãn như làn gió biển.",
    },
    {
        id: "c-02",
        code: "PS-C02",
        name: "Xanh Cổ Vịt Sang Trọng",
        hex: "#2F6D7A",
        tone: "cool",
        description: "Gam xanh đậm hiện đại, thích hợp làm tường điểm nhấn ấn tượng.",
    },
    {
        id: "c-03",
        code: "PS-C03",
        name: "Xanh Rêu Rừng Sâu",
        hex: "#588157",
        tone: "cool",
        description: "Sắc xanh thiên nhiên cân bằng thị giác, mang hơi thở tươi mới.",
    },

    // Tông Pastel (3 màu)
    {
        id: "p-01",
        code: "PS-P01",
        name: "Xanh Bạc Hà Pastel",
        hex: "#BDE0CE",
        tone: "pastel",
        description: "Nhẹ nhàng, tươi mát, giúp căn phòng luôn dịu mắt suốt cả ngày.",
    },
    {
        id: "p-02",
        code: "PS-P02",
        name: "Hồng Phấn Dịu Dàng",
        hex: "#F2C6CE",
        tone: "pastel",
        description: "Sắc hồng phấn tinh tế, mang lại nét mềm mại và thân thiện.",
    },
    {
        id: "p-03",
        code: "PS-P03",
        name: "Oải Hương Mơ Màng",
        hex: "#D8CCF0",
        tone: "pastel",
        description: "Tông tím nhạt thư thái, tạo điểm nhấn nhẹ cho không gian sáng tạo.",
    },
];

export function findPaintColorById(id: string): PaintColor {
    return PAINT_COLORS.find((color) => color.id === id) ?? PAINT_COLORS[0];
}

export const DEFAULT_ROOM_COLORS: RoomZoneColors = {
    mainWall: findPaintColorById("n-02"),
    accentWall: findPaintColorById("c-02"),
    ceiling: findPaintColorById("n-01"),
};

export const COLOR_COMBO_PRESETS: ColorComboPreset[] = [
    {
        id: "combo-nordic",
        name: "Bắc Âu Tối Giản",
        style: "Thanh lịch & Sáng thoáng",
        description: "Trần trắng sứ, tường kem nhẹ kết hợp tường nhấn xám khói hiện đại.",
        colors: {
            mainWallId: "n-02",
            accentWallId: "n-03",
            ceilingId: "n-01",
        },
    },
    {
        id: "combo-terracotta",
        name: "Ấm Áp Hiện Đại",
        style: "Nổi bật & Gần gũi",
        description: "Tường vàng cát ấm kết hợp điểm nhấn cam đất Terracotta đầy sức sống.",
        colors: {
            mainWallId: "w-01",
            accentWallId: "w-02",
            ceilingId: "n-01",
        },
    },
    {
        id: "combo-ocean",
        name: "Biển Xanh Thư Giãn",
        style: "Mát mẻ & Chiều sâu",
        description: "Sự kết hợp hài hòa giữa trắng sứ và sắc xanh cổ vịt sang trọng.",
        colors: {
            mainWallId: "n-01",
            accentWallId: "c-02",
            ceilingId: "n-01",
        },
    },
    {
        id: "combo-pastel",
        name: "Pastel Nhẹ Nhàng",
        style: "Tươi trẻ & Dịu mắt",
        description: "Tường kem sáng phối cùng xanh bạc hà pastel mát lành.",
        colors: {
            mainWallId: "n-02",
            accentWallId: "p-01",
            ceilingId: "n-01",
        },
    },
];