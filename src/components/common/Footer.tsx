import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer d-print-none">
            <div className="footer-container">
                <div className="footer-column">
                    <Link to="/" className="footer-logo">
                        PAINT SHOP
                    </Link>
                    <p className="footer-desc">
                        Hệ thống phân phối sơn nội thất, ngoại thất, sơn lót và sơn chuyên dụng chính hãng
                        từ Dulux, Jotun, Nippon, Kova. Cam kết pha màu chuẩn và giao hàng tận công trình.
                    </p>
                    <div className="footer-badges">
                        <span className="footer-badge-item">100% Chính hãng</span>
                        <span className="footer-badge-item">Pha màu vi tính</span>
                        <span className="footer-badge-item">Tư vấn định mức</span>
                    </div>
                </div>

                <div className="footer-column">
                    <h3>Khám phá</h3>
                    <ul className="footer-links">
                        <li>
                            <Link to="/">Trang chủ</Link>
                        </li>
                        <li>
                            <Link to="/products">Tất cả sản phẩm</Link>
                        </li>
                        <li>
                            <Link to="/categories">Danh mục sơn</Link>
                        </li>
                        <li>
                            <Link to="/about">Giới thiệu</Link>
                        </li>
                        <li>
                            <Link to="/contact">Liên hệ tư vấn</Link>
                        </li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h3>Khách hàng</h3>
                    <ul className="footer-links">
                        <li>
                            <Link to="/cart">Giỏ hàng của bạn</Link>
                        </li>
                        <li>
                            <Link to="/checkout">Thanh toán</Link>
                        </li>
                        <li>
                            <Link to="/orders">Lịch sử đơn hàng</Link>
                        </li>
                        <li>
                            <Link to="/profile">Thông tin tài khoản</Link>
                        </li>
                        <li>
                            <Link to="/login">Đăng nhập / Đăng ký</Link>
                        </li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h3>Liên hệ cửa hàng</h3>
                    <ul className="footer-contact-list">
                        <li>
                            <strong>Showroom:</strong> Số 128 Nguyễn Văn Linh, Quận 7, TP. HCM
                        </li>
                        <li>
                            <strong>Hotline:</strong> 1900 6868 (08:00 - 21:00)
                        </li>
                        <li>
                            <strong>Email:</strong> hotro@paintshop.vn
                        </li>
                        <li>
                            <strong>Kỹ thuật:</strong> Hỗ trợ tính toán lượng sơn &amp; phối màu miễn phí
                        </li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="footer-bottom-inner">
                    <span>© {new Date().getFullYear()} PAINT SHOP. Nền tảng bán sơn trực tuyến.</span>
                    <div className="footer-payments">
                        <span>COD</span>
                        <span>Chuyển khoản</span>
                        <span>Ví điện tử</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
