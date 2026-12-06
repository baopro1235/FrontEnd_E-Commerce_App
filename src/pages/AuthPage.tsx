import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import "./AuthPage.css";

function AuthPage() {
    const { login, register } = useAuth();
    const [activeTab, setActiveTab] = useState<"login" | "register">("login");

    // Login Form State
    const [loginEmail, setLoginEmail] = useState("");
    const [loginPassword, setLoginPassword] = useState("");

    // Register Form State
    const [regName, setRegName] = useState("");
    const [regEmail, setRegEmail] = useState("");
    const [regPhone, setRegPhone] = useState("");
    const [regPassword, setRegPassword] = useState("");
    const [regConfirmPassword, setRegConfirmPassword] = useState("");

    // Status Messages
    const [errorMsg, setErrorMsg] = useState("");
    const [successMsg, setSuccessMsg] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleNavigate = (path: string) => {
        window.dispatchEvent(new CustomEvent("navigate", { detail: path }));
    };

    // Điền tài khoản demo
    const handleFillDemo = () => {
        setActiveTab("login");
        setLoginEmail("baopro@gmail.com");
        setLoginPassword("123");
        setErrorMsg("");
    };

    // Xử lý đăng nhập
    const handleLoginSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg("");
        setSuccessMsg("");
        setIsSubmitting(true);

        const res = await login(loginEmail, loginPassword);
        setIsSubmitting(false);

        if (res.success) {
            setSuccessMsg("✓ Đăng nhập thành công! Đang chuyển hướng...");
            setTimeout(() => {
                handleNavigate("/profile");
            }, 800);
        } else {
            setErrorMsg(res.message || "Đăng nhập thất bại.");
        }
    };

    // Xử lý đăng ký
    const handleRegisterSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg("");
        setSuccessMsg("");

        if (regPassword !== regConfirmPassword) {
            setErrorMsg("Mật khẩu xác nhận không khớp!");
            return;
        }

        if (regPassword.length < 3) {
            setErrorMsg("Mật khẩu phải từ 3 ký tự trở lên!");
            return;
        }

        setIsSubmitting(true);
        const res = await register({
            fullName: regName,
            email: regEmail,
            phone: regPhone,
            password: regPassword,
        });
        setIsSubmitting(false);

        if (res.success) {
            setSuccessMsg("✓ Đăng ký tài khoản thành công! Đang chuyển hướng...");
            setTimeout(() => {
                handleNavigate("/profile");
            }, 800);
        } else {
            setErrorMsg(res.message || "Đăng ký thất bại.");
        }
    };

    return (
        <main className="auth-page">
            <div className="auth-card">
                <div className="auth-header">
                    <h1>PAINT SHOP</h1>
                    <p>Chào mừng bạn đến với hệ thống bán sơn trực tuyến</p>
                </div>

                <div className="auth-tabs">
                    <button
                        type="button"
                        className={`auth-tab-btn ${activeTab === "login" ? "active" : ""}`}
                        onClick={() => {
                            setActiveTab("login");
                            setErrorMsg("");
                            setSuccessMsg("");
                        }}
                    >
                        Đăng Nhập
                    </button>
                    <button
                        type="button"
                        className={`auth-tab-btn ${activeTab === "register" ? "active" : ""}`}
                        onClick={() => {
                            setActiveTab("register");
                            setErrorMsg("");
                            setSuccessMsg("");
                        }}
                    >
                        Đăng Ký
                    </button>
                </div>

                {errorMsg && <div className="auth-alert-error" style={{ marginBottom: "16px" }}>{errorMsg}</div>}
                {successMsg && <div className="auth-alert-success" style={{ marginBottom: "16px" }}>{successMsg}</div>}

                {activeTab === "login" ? (
                    <form onSubmit={handleLoginSubmit} className="auth-form">
                        <div className="form-group">
                            <label>Địa chỉ Email *</label>
                            <input
                                type="email"
                                required
                                placeholder="name@example.com"
                                value={loginEmail}
                                onChange={(e) => setLoginEmail(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label>Mật khẩu *</label>
                            <input
                                type="password"
                                required
                                placeholder="Nhập mật khẩu"
                                value={loginPassword}
                                onChange={(e) => setLoginPassword(e.target.value)}
                            />
                        </div>

                        <button
                            type="submit"
                            className="auth-btn-submit"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Đang xử lý..." : "ĐĂNG NHẬP"}
                        </button>

                        <div className="demo-account-box">
                            <p>💡 Tài khoản trải nghiệm nhanh:</p>
                            <div>Email: <strong>baopro@gmail.com</strong></div>
                            <div>Mật khẩu: <strong>123</strong></div>
                            <button
                                type="button"
                                className="demo-account-btn"
                                onClick={handleFillDemo}
                            >
                                Điền nhanh thông tin này
                            </button>
                        </div>
                    </form>
                ) : (
                    <form onSubmit={handleRegisterSubmit} className="auth-form">
                        <div className="form-group">
                            <label>Họ và tên *</label>
                            <input
                                type="text"
                                required
                                placeholder="Nguyễn Văn A"
                                value={regName}
                                onChange={(e) => setRegName(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label>Địa chỉ Email *</label>
                            <input
                                type="email"
                                required
                                placeholder="name@example.com"
                                value={regEmail}
                                onChange={(e) => setRegEmail(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label>Số điện thoại *</label>
                            <input
                                type="tel"
                                required
                                placeholder="0912345678"
                                value={regPhone}
                                onChange={(e) => setRegPhone(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label>Mật khẩu *</label>
                            <input
                                type="password"
                                required
                                placeholder="Tối thiểu 3 ký tự"
                                value={regPassword}
                                onChange={(e) => setRegPassword(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label>Xác nhận mật khẩu *</label>
                            <input
                                type="password"
                                required
                                placeholder="Nhập lại mật khẩu"
                                value={regConfirmPassword}
                                onChange={(e) => setRegConfirmPassword(e.target.value)}
                            />
                        </div>

                        <button
                            type="submit"
                            className="auth-btn-submit"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Đang xử lý..." : "ĐĂNG KÝ TÀI KHOẢN"}
                        </button>
                    </form>
                )}
            </div>
        </main>
    );
}

export default AuthPage;
