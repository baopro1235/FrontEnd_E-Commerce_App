import { useEffect, useState } from "react";
import type { Category } from "../types/Category";
import { getCategories, fallbackCategories } from "../api/categoryService";
import "./CategoriesPage.css";

const CATEGORY_HIGHLIGHTS: Record<string, string[]> = {
    "Sơn nội thất": [
        "Màng sơn mịn màng, che phủ tốt",
        "Kháng khuẩn, dễ dàng lau chùi vết bẩn",
        "Mùi nhẹ, hàm lượng VOC thấp an toàn",
        "Bền màu, đa dạng bảng màu phong phú",
    ],
    "Sơn ngoại thất": [
        "Công nghệ chống thấm nước vượt trội",
        "Kháng tia cực tím UV và phản xạ nhiệt",
        "Ngăn ngừa nấm mốc và rong rêu phát triển",
        "Chống bong tróc, bảo vệ công trình 10+ năm",
    ],
    "Sơn lót": [
        "Tăng cường độ bám dính của lớp sơn phủ",
        "Kháng kiềm, chống ố vàng từ xi măng ẩm",
        "Tạo bề mặt đồng đều, tiết kiệm sơn phủ",
        "Kéo dài tuổi thọ công trình tối đa",
    ],
    "Sơn chuyên dụng": [
        "Chống rỉ sét bề mặt kim loại, sắt mạ kẽm",
        "Chịu được nhiệt độ cao và thời tiết khắc nghiệt",
        "Độ bám dính cực cao trên bề mặt gỗ và bê tông",
        "Chống mài mòn hóa chất và va đập cơ học",
    ],
};

function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>(fallbackCategories);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadCategories = async () => {
            try {
                const data = await getCategories();
                if (data && data.length > 0) {
                    setCategories(data);
                }
            } catch (err) {
                console.error("Lỗi tải danh mục:", err);
            } finally {
                setLoading(false);
            }
        };

        loadCategories();
    }, []);

    const handleSelectCategory = (categoryName: string) => {
        window.dispatchEvent(
            new CustomEvent("navigate", {
                detail: `/products?category=${encodeURIComponent(categoryName)}`,
            })
        );
    };

    return (
        <main className="categories-page">
            <div className="categories-hero">
                <span className="categories-badge">DANH MỤC SẢN PHẨM</span>
                <h1>Các Dòng Sơn Chuyên Dụng</h1>
                <p>
                    Lựa chọn dòng sơn tối ưu nhất cho từng bề mặt công trình của bạn - từ nội thất ấm cúng, 
                    ngoại thất chống chịu thời tiết khắc nghiệt đến sơn lót bảo vệ nền tường.
                </p>
            </div>

            {loading ? (
                <p style={{ textAlign: "center", padding: "60px 0" }}>Đang tải danh mục...</p>
            ) : (
                <div className="categories-full-grid">
                    {categories.map((cat) => {
                        const highlights = CATEGORY_HIGHLIGHTS[cat.name] || [
                            "Chất lượng cao chính hãng",
                            "Độ phủ lý thuyết tối ưu",
                            "Thân thiện môi trường",
                        ];

                        return (
                            <div className="category-detail-card" key={cat.id}>
                                <div className={`cat-banner ${cat.color || "interior"}`}>
                                    <img
                                        src={cat.image || "/images/interior-paint.svg"}
                                        alt={cat.name}
                                    />
                                    {cat.productCount && (
                                        <span className="cat-badge-count">
                                            {cat.productCount} sản phẩm
                                        </span>
                                    )}
                                </div>

                                <div className="cat-card-body">
                                    <h3>{cat.name}</h3>
                                    <p>{cat.description}</p>

                                    <ul className="cat-features-list">
                                        {highlights.map((item, idx) => (
                                            <li key={idx}>{item}</li>
                                        ))}
                                    </ul>

                                    <button
                                        type="button"
                                        className="btn-view-cat-products"
                                        onClick={() => handleSelectCategory(cat.name)}
                                    >
                                        Khám phá {cat.name} →
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Mục Tư vấn chọn dòng sơn */}
            <section className="paint-consultation-section">
                <h2>Gợi Ý Lựa Chọn Sơn Phù Hợp Cho Từng Khu Vực</h2>
                <p className="consult-subtitle">
                    Mỗi không gian có đặc tính môi trường và yêu cầu kỹ thuật riêng biệt:
                </p>

                <div className="consult-grid">
                    <div className="consult-card">
                        <h4>🏠 Phòng khách & Phòng ngủ</h4>
                        <p>
                            Nên ưu tiên <strong>Sơn nội thất cao cấp</strong> có tính năng dễ lau chùi, 
                            màng sơn bóng nhẹ hoặc mịn mờ, không mùi để bảo đảm sức khỏe cả gia đình.
                        </p>
                    </div>

                    <div className="consult-card">
                        <h4>🌧️ Mặt tiền & Ban công</h4>
                        <p>
                            Bắt buộc sử dụng <strong>Sơn ngoại thất chống thấm</strong> có khả năng co giãn chống nứt, 
                            kháng tia UV và chống rêu mốc trước mưa bão nhiệt đới.
                        </p>
                    </div>

                    <div className="consult-card">
                        <h4>🧱 Tường mới xây & Tường ẩm</h4>
                        <p>
                            Cần thi công tối thiểu 1 - 2 lớp <strong>Sơn lót kháng kiềm</strong> để triệt tiêu độ kiềm 
                            trong vữa xi măng, ngăn ngừa loang ố màu sơn phủ.
                        </p>
                    </div>

                    <div className="consult-card">
                        <h4>⚙️ Lan can & Khung cửa sắt</h4>
                        <p>
                            Sử dụng <strong>Sơn chống rỉ chuyên dụng</strong> gốc dầu hoặc epoxy để tạo lớp màng ngăn 
                            oxy hóa bề mặt kim loại trước độ ẩm không khí.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default CategoriesPage;
