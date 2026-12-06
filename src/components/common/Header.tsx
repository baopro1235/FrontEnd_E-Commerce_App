
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import "./Header.css";

interface HeaderProps {
    currentPath?: string;
}

function Header({ currentPath = "/" }: HeaderProps) {
    const { totalItems } = useCart();
    const { currentUser, isLoggedIn, logout } = useAuth();

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent("navigate", { detail: path }));
    };

    return (
        <header className="header">
            <div className="header-container">
                {/* Logo */}
                <a
                    href="/"
                    className="header-logo"
                    onClick={(e) => handleNavClick(e, "/")}
                >
                    PAINT SHOP
                </a>

                {/* Search */}
                <div className="header-search">
                    <input
                        type="text"
                        placeholder="Tìm kiếm sản phẩm sơn..."
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                window.dispatchEvent(new CustomEvent("navigate", { detail: "/products" }));
                            }
                        }}
                    />
                    <button
                        type="button"
                        onClick={() => {
                            window.dispatchEvent(new CustomEvent("navigate", { detail: "/products" }));
                        }}
                    >
                        Tìm kiếm
                    </button>
                </div>

                {/* User and Cart */}
                <div className="header-actions">
                    {isLoggedIn && currentUser ? (
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <a
                                href="/profile"
                                style={{ fontWeight: 600, color: "#ea580c", textDecoration: "none" }}
                                onClick={(e) => handleNavClick(e, "/profile")}
                            >
                                👤 {currentUser.fullName}
                            </a>
                            <button
                                type="button"
                                onClick={logout}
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
                        <a href="/login" onClick={(e) => handleNavClick(e, "/login")}>
                            👤 Đăng nhập
                        </a>
                    )}

                    <a
                        href="/cart"
                        className="cart-btn-link"
                        onClick={(e) => handleNavClick(e, "/cart")}
                    >
                        🛒 Giỏ hàng
                        {totalItems > 0 && (
                            <span className="cart-badge">{totalItems}</span>
                        )}
                    </a>
                </div>
            </div>

            {/* Navigation */}
            <nav className="header-nav">
                <a
                    href="/"
                    className={currentPath === "/" ? "active" : ""}
                    onClick={(e) => handleNavClick(e, "/")}
                >
                    Trang chủ
                </a>
                <a
                    href="/products"
                    className={currentPath.startsWith("/products") ? "active" : ""}
                    onClick={(e) => handleNavClick(e, "/products")}
                >
                    Sản phẩm
                </a>
                <a
                    href="/categories"
                    className={currentPath === "/categories" ? "active" : ""}
                    onClick={(e) => handleNavClick(e, "/categories")}
                >
                    Danh mục
                </a>
                <a href="/about" onClick={(e) => handleNavClick(e, "/about")}>Giới thiệu</a>
                <a href="/contact" onClick={(e) => handleNavClick(e, "/contact")}>Liên hệ</a>
            </nav>
        </header>
    );
}

export default Header;
