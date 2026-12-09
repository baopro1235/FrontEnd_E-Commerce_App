import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Header.css";

function Header() {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, isAuthenticated, logout } = useAuth();
    const [searchKeyword, setSearchKeyword] = useState("");

    const currentPath = location.pathname;

    const handleSearch = () => {
        const trimmed = searchKeyword.trim();
        if (trimmed) {
            navigate(`/products?search=${encodeURIComponent(trimmed)}`);
        } else {
            navigate("/products");
        }
    };

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <header className="header">
            <div className="header-container">
                {/* Logo */}
                <Link to="/" className="header-logo">
                    PAINT SHOP
                </Link>

                {/* Search */}
                <div className="header-search">
                    <input
                        type="text"
                        placeholder="Tìm kiếm sản phẩm sơn..."
                        value={searchKeyword}
                        onChange={(e) => setSearchKeyword(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                handleSearch();
                            }
                        }}
                    />
                    <button type="button" onClick={handleSearch}>
                        Tìm kiếm
                    </button>
                </div>

                {/* User and Cart */}
                <div className="header-actions">
                    {isAuthenticated && user ? (
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <Link
                                to="/profile"
                                style={{
                                    fontWeight: 600,
                                    color: "#ea580c",
                                    textDecoration: "none",
                                }}
                            >
                                👤 {user.fullName}
                            </Link>

                            <button
                                type="button"
                                onClick={handleLogout}
                                style={{
                                    background: "none",
                                    border: "none",
                                    color: "#9ca3af",
                                    fontSize: "12px",
                                    cursor: "pointer",
                                    padding: 0,
                                }}
                                title="Đăng xuất"
                            >
                                (Thoát)
                            </button>
                        </div>
                    ) : (
                        <Link to="/login">
                            👤 Đăng nhập
                        </Link>
                    )}

                    {/* TODO (feat/cart): hiển thị badge số lượng sản phẩm từ CartContext của nhóm */}
                    <Link to="/cart" className="cart-btn-link">
                        🛒 Giỏ hàng
                    </Link>
                </div>
            </div>

            {/* Navigation */}
            <nav className="header-nav">
                <Link to="/" className={currentPath === "/" ? "active" : ""}>
                    Trang chủ
                </Link>

                <Link
                    to="/products"
                    className={currentPath.startsWith("/products") ? "active" : ""}
                >
                    Sản phẩm
                </Link>

                <Link
                    to="/categories"
                    className={currentPath === "/categories" ? "active" : ""}
                >
                    Danh mục
                </Link>

                <Link to="/about">Giới thiệu</Link>

                <Link to="/contact">Liên hệ</Link>
            </nav>
        </header>
    );
}

export default Header;
