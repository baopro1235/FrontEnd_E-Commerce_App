import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Category } from "../../types/Category";
import { getCategories, fallbackCategories } from "../../api/categoryService";
import "./CategoryList.css";

function CategoryList() {
    const [categories, setCategories] = useState<Category[]>(fallbackCategories);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const data = await getCategories();
                if (data && data.length > 0) {
                    setCategories(data);
                }
            } catch (err) {
                console.warn("Lỗi tải danh mục:", err);
            }
        };

        fetchCategories();
    }, []);

    return (
        <section className="category-section">
            <div className="category-heading">
                <div>
                    <span className="section-label">DANH MỤC SẢN PHẨM</span>
                    <h2>Khám phá các dòng sơn</h2>
                    <p>Lựa chọn sản phẩm phù hợp với nhu cầu của bạn.</p>
                </div>
                <Link
                    to="/categories"
                    style={{
                        color: "#ea580c",
                        fontWeight: 600,
                        fontSize: "14px",
                        textDecoration: "none",
                        alignSelf: "center",
                    }}
                >
                    Xem tất cả danh mục →
                </Link>
            </div>

            <div className="category-grid">
                {categories.map((category) => (
                    <Link
                        to={`/products?category=${encodeURIComponent(category.name)}`}
                        className="category-card"
                        key={category.id}
                    >
                        <div className={`category-visual ${category.color || "interior"}`}>
                            <div className="paint-can">
                                <div className="paint-can-lid"></div>
                                <span>{category.label || category.name.slice(0, 8).toUpperCase()}</span>
                            </div>
                        </div>

                        <div className="category-info">
                            <h3>{category.name}</h3>
                            <p>{category.description}</p>
                            <span className="category-link">
                                Khám phá {category.productCount ? `(${category.productCount}+ sản phẩm)` : ""} <span aria-hidden="true">→</span>
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}

export default CategoryList;
