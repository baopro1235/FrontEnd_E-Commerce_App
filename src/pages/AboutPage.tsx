import { Link } from "react-router-dom";
import "./AboutPage.css";

const CORE_VALUES = [
    {
        icon: "🎨",
        title: "Pha màu chuẩn xác",
        desc: "Hệ thống pha màu vi tính tự động giúp tái tạo chính xác hàng nghìn tông màu theo bảng màu hãng.",
    },
    {
        icon: "🛡️",
        title: "Chính hãng 100%",
        desc: "Sản phẩm nhập trực tiếp từ nhà phân phối chính thức, đầy đủ tem nhãn và chứng từ xuất xưởng.",
    },
    {
        icon: "📐",
        title: "Tính toán định mức",
        desc: "Hỗ trợ ước lượng diện tích cần sơn ngay trong giỏ hàng để tránh mua thiếu hoặc dư thừa lãng phí.",
    },
    {
        icon: "🚚",
        title: "Giao hàng linh hoạt",
        desc: "Đóng gói chắc chắn, hỗ trợ giao nhanh tận chân công trình và miễn phí vận chuyển đơn đạt hạn mức.",
    },
];

const PARTNER_BRANDS = [
    { name: "Dulux", desc: "Sơn nội thất & ngoại thất cao cấp, dễ lau chùi, bền màu." },
    { name: "Jotun", desc: "Giải pháp sơn chống thấm, chịu thời tiết khắc nghiệt." },
    { name: "Nippon", desc: "Công nghệ sơn lót kháng kiềm và sơn phủ thân thiện môi trường." },
    { name: "Kova", desc: "Sơn chống thấm và sơn chuyên dụng phù hợp khí hậu Việt Nam." },
];

function AboutPage() {
    return (
        <main className="about-page">
            <section className="about-hero">
                <div>
                    <span className="about-label">VỀ PAINT SHOP</span>
                    <h1>Mang sắc màu bền đẹp đến mọi công trình Việt</h1>
                    <p>
                        PAINT SHOP là nền tảng mua sắm sơn trực tuyến được thiết kế giúp gia chủ, kiến trúc sư và
                        nhà thầu dễ dàng chọn đúng dòng sơn, tính toán định mức hợp lý và đặt hàng minh bạch chỉ trong
                        vài bước.
                    </p>
                    <div className="about-hero-actions">
                        <Link to="/products" className="about-btn-primary">
                            Khám phá sản phẩm
                        </Link>
                        <Link to="/contact" className="about-btn-secondary">
                            Liên hệ tư vấn
                        </Link>
                    </div>
                </div>

                <div className="about-stats-grid">
                    <div className="about-stat-card">
                        <strong>4+</strong>
                        <span>Thương hiệu sơn hàng đầu</span>
                    </div>
                    <div className="about-stat-card">
                        <strong>100%</strong>
                        <span>Hàng chính hãng có tem</span>
                    </div>
                    <div className="about-stat-card">
                        <strong>4 nhóm</strong>
                        <span>Nội, ngoại thất, lót &amp; chuyên dụng</span>
                    </div>
                    <div className="about-stat-card">
                        <strong>24/7</strong>
                        <span>Đặt hàng &amp; theo dõi đơn online</span>
                    </div>
                </div>
            </section>

            <section className="about-section">
                <div className="about-section-heading">
                    <h2>Giá trị chúng tôi cam kết</h2>
                    <p>
                        Mỗi thùng sơn được giao đi đều trải qua quy trình kiểm tra hạn sử dụng, quy cách đóng gói và tư
                        vấn kỹ thuật rõ ràng.
                    </p>
                </div>

                <div className="about-values-grid">
                    {CORE_VALUES.map((item) => (
                        <article className="about-value-card" key={item.title}>
                            <div className="about-value-icon" aria-hidden="true">
                                {item.icon}
                            </div>
                            <h3>{item.title}</h3>
                            <p>{item.desc}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="about-section">
                <div className="about-section-heading">
                    <h2>Thương hiệu đối tác tiêu biểu</h2>
                    <p>Bấm vào từng thương hiệu để lọc và xem nhanh các dòng sơn đang phân phối tại cửa hàng.</p>
                </div>

                <div className="about-brands-grid">
                    {PARTNER_BRANDS.map((brand) => (
                        <Link
                            to={`/products?search=${encodeURIComponent(brand.name)}`}
                            className="about-brand-card"
                            key={brand.name}
                        >
                            <strong>{brand.name}</strong>
                            <span>{brand.desc}</span>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="about-cta">
                <div>
                    <h2>Cần báo giá hoặc tư vấn chọn hệ sơn phù hợp?</h2>
                    <p>
                        Đội ngũ kỹ thuật của PAINT SHOP luôn sẵn sàng hỗ trợ dự toán lượng sơn và giải đáp thắc mắc cho
                        công trình của bạn.
                    </p>
                </div>
                <Link to="/contact" className="about-btn-primary">
                    Gửi yêu cầu ngay →
                </Link>
            </section>
        </main>
    );
}

export default AboutPage;
