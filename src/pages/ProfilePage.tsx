import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import type { Address, OrderRecord } from "../types/User";
import { getAddressesByUserId, addAddressApi, getOrdersByUserId } from "../api/authService";
import "./ProfilePage.css";

function ProfilePage() {
    const { currentUser, logout, updateProfile } = useAuth();
    const [activeTab, setActiveTab] = useState<"info" | "address" | "orders">("info");

    // Form thông tin
    const [name, setName] = useState(currentUser?.fullName || "");
    const [phone, setPhone] = useState(currentUser?.phone || "");
    const [infoSuccess, setInfoSuccess] = useState("");

    // Địa chỉ
    const [addresses, setAddresses] = useState<Address[]>([]);
    const [newReceiver, setNewReceiver] = useState("");
    const [newPhone, setNewPhone] = useState("");
    const [newAddressText, setNewAddressText] = useState("");
    const [isAddingAddress, setIsAddingAddress] = useState(false);

    // Đơn hàng
    const [orders, setOrders] = useState<OrderRecord[]>([]);

    useEffect(() => {
        if (!currentUser) return;

        const loadUserData = async () => {
            const addrs = await getAddressesByUserId(currentUser.id);
            setAddresses(addrs);

            const ords = await getOrdersByUserId(currentUser.id);
            setOrders(ords);
        };

        loadUserData();
    }, [currentUser]);

    const handleNavigate = (path: string) => {
        window.dispatchEvent(new CustomEvent("navigate", { detail: path }));
    };

    if (!currentUser) {
        return (
            <main className="profile-page" style={{ textAlign: "center", padding: "80px 20px" }}>
                <h2>Bạn chưa đăng nhập</h2>
                <p style={{ color: "#6b7280", margin: "12px 0 24px" }}>
                    Vui lòng đăng nhập để xem thông tin tài khoản và đơn hàng.
                </p>
                <button
                    type="button"
                    className="btn-save-profile"
                    onClick={() => handleNavigate("/login")}
                >
                    Đăng nhập ngay
                </button>
            </main>
        );
    }

    const handleSaveInfo = (e: React.FormEvent) => {
        e.preventDefault();
        updateProfile({ fullName: name, phone });
        setInfoSuccess("✓ Cập nhật thông tin thành công!");
        setTimeout(() => setInfoSuccess(""), 3000);
    };

    const handleAddAddress = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newReceiver || !newPhone || !newAddressText) return;

        const created = await addAddressApi({
            userId: currentUser.id,
            receiverName: newReceiver,
            phone: newPhone,
            address: newAddressText,
            isDefault: addresses.length === 0,
        });

        setAddresses([...addresses, created]);
        setNewReceiver("");
        setNewPhone("");
        setNewAddressText("");
        setIsAddingAddress(false);
    };

    return (
        <main className="profile-page">
            {/* Header thông tin người dùng */}
            <div className="profile-hero">
                <div className="profile-user-info">
                    <div className="user-avatar-circle">
                        {currentUser.fullName ? currentUser.fullName.charAt(0).toUpperCase() : "U"}
                    </div>
                    <div className="user-details">
                        <h2>{currentUser.fullName}</h2>
                        <p>{currentUser.email}</p>
                        <span className="user-role-badge">Khách hàng thành viên</span>
                    </div>
                </div>

                <button type="button" className="btn-logout" onClick={logout}>
                    Đăng xuất
                </button>
            </div>

            {/* Navigation Tabs */}
            <div className="profile-tabs-nav">
                <button
                    type="button"
                    className={`profile-tab-btn ${activeTab === "info" ? "active" : ""}`}
                    onClick={() => setActiveTab("info")}
                >
                    Thông Tin Cá Nhân
                </button>
                <button
                    type="button"
                    className={`profile-tab-btn ${activeTab === "address" ? "active" : ""}`}
                    onClick={() => setActiveTab("address")}
                >
                    Sổ Địa Chỉ ({addresses.length})
                </button>
                <button
                    type="button"
                    className={`profile-tab-btn ${activeTab === "orders" ? "active" : ""}`}
                    onClick={() => setActiveTab("orders")}
                >
                    Lịch Sử Đơn Hàng ({orders.length})
                </button>
            </div>

            {/* Panel Tab */}
            <div className="profile-tab-panel">
                {activeTab === "info" && (
                    <div>
                        <h3>Cập Nhật Hồ Sơ</h3>
                        {infoSuccess && (
                            <p style={{ color: "#16a34a", fontWeight: 600, marginBottom: "16px" }}>
                                {infoSuccess}
                            </p>
                        )}
                        <form onSubmit={handleSaveInfo} className="profile-edit-form">
                            <div className="form-group">
                                <label>Họ và tên</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Số điện thoại</label>
                                <input
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group form-field-full">
                                <label>Địa chỉ Email (Không thể thay đổi)</label>
                                <input
                                    type="email"
                                    value={currentUser.email}
                                    disabled
                                    style={{ background: "#f3f4f6", cursor: "not-allowed" }}
                                />
                            </div>

                            <button type="submit" className="btn-save-profile">
                                Lưu Thay Đổi
                            </button>
                        </form>
                    </div>
                )}

                {activeTab === "address" && (
                    <div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                            <h3 style={{ margin: 0 }}>Địa Chỉ Nhận Hàng</h3>
                            <button
                                type="button"
                                className="btn-save-profile"
                                style={{ margin: 0, padding: "8px 16px", fontSize: "13px" }}
                                onClick={() => setIsAddingAddress(!isAddingAddress)}
                            >
                                {isAddingAddress ? "Hủy" : "+ Thêm Địa Chỉ Mới"}
                            </button>
                        </div>

                        {isAddingAddress && (
                            <form onSubmit={handleAddAddress} style={{ background: "#f9fafb", padding: "20px", borderRadius: "10px", marginBottom: "24px" }}>
                                <h4 style={{ margin: "0 0 14px", color: "#111827" }}>Thêm địa chỉ giao nhận mới</h4>
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px" }}>
                                    <input
                                        type="text"
                                        placeholder="Tên người nhận *"
                                        required
                                        value={newReceiver}
                                        onChange={(e) => setNewReceiver(e.target.value)}
                                        style={{ padding: "10px", border: "1px solid #d1d5db", borderRadius: "6px" }}
                                    />
                                    <input
                                        type="tel"
                                        placeholder="Số điện thoại *"
                                        required
                                        value={newPhone}
                                        onChange={(e) => setNewPhone(e.target.value)}
                                        style={{ padding: "10px", border: "1px solid #d1d5db", borderRadius: "6px" }}
                                    />
                                </div>
                                <input
                                    type="text"
                                    placeholder="Địa chỉ chi tiết (Số nhà, đường, phường, quận...) *"
                                    required
                                    value={newAddressText}
                                    onChange={(e) => setNewAddressText(e.target.value)}
                                    style={{ width: "100%", padding: "10px", border: "1px solid #d1d5db", borderRadius: "6px", boxSizing: "border-box", marginBottom: "14px" }}
                                />
                                <button type="submit" className="btn-save-profile" style={{ margin: 0 }}>
                                    Xác Nhận Thêm
                                </button>
                            </form>
                        )}

                        <div className="addresses-grid">
                            {addresses.map((addr) => (
                                <div className={`address-card ${addr.isDefault ? "default" : ""}`} key={addr.id}>
                                    {addr.isDefault && <span className="default-addr-tag">Mặc định</span>}
                                    <h4>{addr.receiverName}</h4>
                                    <p>📞 {addr.phone}</p>
                                    <p>📍 {addr.address}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === "orders" && (
                    <div>
                        <h3>Lịch Sử Đơn Hàng Của Bạn</h3>
                        {orders.length === 0 ? (
                            <div className="empty-orders">
                                <p>Bạn chưa có đơn đặt hàng nào.</p>
                                <button
                                    type="button"
                                    className="btn-save-profile"
                                    style={{ margin: "16px auto 0" }}
                                    onClick={() => handleNavigate("/products")}
                                >
                                    Khám phá sản phẩm ngay
                                </button>
                            </div>
                        ) : (
                            <div className="orders-table">
                                {orders.map((ord) => (
                                    <div className="order-item-card" key={ord.id}>
                                        <div className="order-item-card-header">
                                            <div>
                                                <span className="order-code">#{ord.id}</span>
                                                <span style={{ color: "#6b7280", fontSize: "13px", marginLeft: "12px" }}>
                                                    {new Date(ord.createdAt).toLocaleDateString("vi-VN")}
                                                </span>
                                            </div>
                                            <span className="order-status-tag">{ord.status}</span>
                                        </div>

                                        <div className="order-summary-line">
                                            <span>Người nhận: <strong>{ord.fullName}</strong> ({ord.phone})</span>
                                            <span>Tổng thanh toán: <strong style={{ color: "#ea580c" }}>{ord.totalAmount.toLocaleString("vi-VN")}₫</strong></span>
                                        </div>
                                        <p style={{ margin: "8px 0 0", fontSize: "13px", color: "#6b7280" }}>
                                            📍 Địa chỉ: {ord.address}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </main>
    );
}

export default ProfilePage;
