import { useState } from "react";
import { Link } from "react-router-dom";
import "./ContactPage.css";

interface ContactFormState {
    fullName: string;
    phone: string;
    email: string;
    topic: string;
    message: string;
}

const INITIAL_FORM: ContactFormState = {
    fullName: "",
    phone: "",
    email: "",
    topic: "Tư vấn chọn loại sơn",
    message: "",
};

function ContactPage() {
    const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
    const [errorMsg, setErrorMsg] = useState("");
    const [submittedInfo, setSubmittedInfo] = useState<ContactFormState | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg("");

        if (!form.fullName.trim() || !form.phone.trim() || !form.message.trim()) {
            setErrorMsg("Vui lòng nhập đầy đủ Họ tên, Số điện thoại và Nội dung cần tư vấn.");
            return;
        }

        if (form.phone.trim().length < 9) {
            setErrorMsg("Số điện thoại không hợp lệ, vui lòng kiểm tra lại.");
            return;
        }

        setSubmittedInfo({ ...form });
        setForm(INITIAL_FORM);
    };

    return (
        <main className="contact-page">
            <div className="contact-header">
                <span className="contact-badge">LIÊN HỆ VỚI CHÚNG TÔI</span>
                <h1>Hỗ Trợ &amp; Tư Vấn Kỹ Thuật Sơn</h1>
                <p>
                    Bạn cần tư vấn phối màu, tính toán lượng sơn cho diện tích nhà ở hoặc hỗ trợ đơn hàng? Hãy liên hệ
                    trực tiếp hoặc gửi yêu cầu qua biểu mẫu dưới đây.
                </p>
            </div>

            <div className="contact-layout">
                <aside className="contact-info-panel">
                    <div className="contact-info-card">
                        <h2>Thông tin cửa hàng</h2>

                        <div className="contact-detail-list">
                            <div className="contact-detail-item">
                                <div className="contact-detail-icon" aria-hidden="true">
                                    📍
                                </div>
                                <div>
                                    <strong>Showroom &amp; Trung tâm pha màu</strong>
                                    <span>Số 128 Nguyễn Văn Linh, Phường Tân Thuận Tây, Quận 7, TP. HCM</span>
                                </div>
                            </div>

                            <div className="contact-detail-item">
                                <div className="contact-detail-icon" aria-hidden="true">
                                    📞
                                </div>
                                <div>
                                    <strong>Hotline tư vấn miễn phí</strong>
                                    <span>1900 6868 — 0909 123 456</span>
                                </div>
                            </div>

                            <div className="contact-detail-item">
                                <div className="contact-detail-icon" aria-hidden="true">
                                    ✉️
                                </div>
                                <div>
                                    <strong>Email hỗ trợ</strong>
                                    <span>hotro@paintshop.vn</span>
                                </div>
                            </div>

                            <div className="contact-detail-item">
                                <div className="contact-detail-icon" aria-hidden="true">
                                    🕒
                                </div>
                                <div>
                                    <strong>Giờ làm việc</strong>
                                    <span>Thứ 2 - Chủ nhật: 08:00 - 21:00</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="contact-quick-box">
                        <h3>Tra cứu nhanh trước khi liên hệ</h3>
                        <p>
                            Bạn có thể xem danh sách sản phẩm theo từng dòng sơn hoặc kiểm tra trực tiếp trạng thái đơn
                            hàng đã đặt.
                        </p>
                        <div className="contact-quick-links">
                            <Link to="/products">Xem sản phẩm</Link>
                            <Link to="/categories">Xem danh mục</Link>
                            <Link to="/orders">Tra cứu đơn hàng</Link>
                        </div>
                    </div>
                </aside>

                <section className="contact-form-card">
                    <h2>Gửi yêu cầu tư vấn</h2>
                    <p className="contact-form-subtitle">
                        Chúng tôi sẽ phản hồi yêu cầu của bạn trong vòng 15 - 30 phút trong giờ làm việc.
                    </p>

                    {submittedInfo ? (
                        <div className="contact-success-box">
                            <h3>✓ Đã tiếp nhận yêu cầu của bạn!</h3>
                            <p>
                                Cảm ơn <strong>{submittedInfo.fullName}</strong> đã liên hệ về chủ đề{" "}
                                <strong>{submittedInfo.topic}</strong>. Tư vấn viên sẽ gọi lại qua số{" "}
                                <strong>{submittedInfo.phone}</strong> trong thời gian sớm nhất.
                            </p>
                            <button
                                type="button"
                                className="contact-reset-btn"
                                onClick={() => setSubmittedInfo(null)}
                            >
                                Gửi yêu cầu khác
                            </button>
                        </div>
                    ) : (
                        <form className="contact-form" onSubmit={handleSubmit}>
                            {errorMsg && <div className="contact-error-text">{errorMsg}</div>}

                            <div className="contact-form-row">
                                <div className="contact-field">
                                    <label htmlFor="contact-name">Họ và tên *</label>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        placeholder="Nguyễn Văn A"
                                        value={form.fullName}
                                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                                        required
                                    />
                                </div>

                                <div className="contact-field">
                                    <label htmlFor="contact-phone">Số điện thoại *</label>
                                    <input
                                        id="contact-phone"
                                        type="tel"
                                        placeholder="0912345678"
                                        value={form.phone}
                                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="contact-form-row">
                                <div className="contact-field">
                                    <label htmlFor="contact-email">Email (tùy chọn)</label>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        placeholder="email@example.com"
                                        value={form.email}
                                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    />
                                </div>

                                <div className="contact-field">
                                    <label htmlFor="contact-topic">Chủ đề hỗ trợ</label>
                                    <select
                                        id="contact-topic"
                                        value={form.topic}
                                        onChange={(e) => setForm({ ...form, topic: e.target.value })}
                                    >
                                        <option value="Tư vấn chọn loại sơn">Tư vấn chọn loại sơn</option>
                                        <option value="Báo giá sơn công trình">Báo giá sơn công trình</option>
                                        <option value="Hỗ trợ đơn hàng">Hỗ trợ đơn hàng</option>
                                        <option value="Góp ý dịch vụ">Góp ý dịch vụ</option>
                                    </select>
                                </div>
                            </div>

                            <div className="contact-field">
                                <label htmlFor="contact-message">Nội dung cần tư vấn *</label>
                                <textarea
                                    id="contact-message"
                                    rows={5}
                                    placeholder="Ví dụ: Nhà mình diện tích 80m2 tường trong nhà cần tư vấn sơn lót và sơn phủ..."
                                    value={form.message}
                                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                                    required
                                />
                            </div>

                            <button type="submit" className="contact-submit-btn">
                                Gửi yêu cầu tư vấn
                            </button>
                        </form>
                    )}
                </section>
            </div>
        </main>
    );
}

export default ContactPage;
