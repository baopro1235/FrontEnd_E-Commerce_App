import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../api/productService";
import ColorSwatchPicker from "../components/visualizer/ColorSwatchPicker";
import RoomSvgCanvas from "../components/visualizer/RoomSvgCanvas";
import { useCart } from "../contexts/CartContext";
import {
    COLOR_COMBO_PRESETS,
    DEFAULT_ROOM_COLORS,
    PAINT_COLORS,
    ZONE_LABELS,
    findPaintColorById,
} from "../data/paintColors";
import { products as fallbackProducts } from "../data/products";
import type { Product } from "../types/Product";
import type {
    ColorComboPreset,
    PaintColor,
    RoomZoneColors,
    RoomZoneKey,
} from "../types/paintColor";
import "./ColorVisualizerPage.css";

function ColorVisualizerPage() {
    const { addToCart } = useCart();

    const [zoneColors, setZoneColors] = useState<RoomZoneColors>(DEFAULT_ROOM_COLORS);
    const [activeZone, setActiveZone] = useState<RoomZoneKey>("accentWall");

    const [products, setProducts] = useState<Product[]>([]);
    const [selectedProductId, setSelectedProductId] = useState<string>("");
    const [quantity, setQuantity] = useState<number>(1);
    const [loadingProducts, setLoadingProducts] = useState<boolean>(true);
    const [cartNotice, setCartNotice] = useState<string>("");

    useEffect(() => {
        let isMounted = true;

        const loadProducts = async () => {
            try {
                const data = await getProducts();
                const activeList = (Array.isArray(data) && data.length > 0 ? data : fallbackProducts).filter(
                    (item) => item.isActive !== false
                );

                if (!isMounted) return;
                setProducts(activeList);
                if (activeList.length > 0) {
                    setSelectedProductId(String(activeList[0].id));
                }
            } catch (err) {
                console.error("Lỗi tải danh sách sản phẩm:", err);
                if (!isMounted) return;
                setProducts(fallbackProducts);
                if (fallbackProducts.length > 0) {
                    setSelectedProductId(String(fallbackProducts[0].id));
                }
            } finally {
                if (isMounted) {
                    setLoadingProducts(false);
                }
            }
        };

        loadProducts();

        return () => {
            isMounted = false;
        };
    }, []);

    const activeColor = zoneColors[activeZone];
    const selectedProduct =
        products.find((item) => String(item.id) === selectedProductId) ?? products[0];

    const handleSelectColor = (color: PaintColor) => {
        setZoneColors((prev) => ({
            ...prev,
            [activeZone]: color,
        }));
        setCartNotice("");
    };

    const handleApplyPreset = (preset: ColorComboPreset) => {
        setZoneColors({
            mainWall: findPaintColorById(preset.colors.mainWallId),
            accentWall: findPaintColorById(preset.colors.accentWallId),
            ceiling: findPaintColorById(preset.colors.ceilingId),
        });
        setCartNotice("");
    };

    const handleResetDefault = () => {
        setZoneColors(DEFAULT_ROOM_COLORS);
        setActiveZone("accentWall");
        setCartNotice("");
    };

    const handleProductChange = (productId: string) => {
        setSelectedProductId(productId);
        setQuantity(1);
        setCartNotice("");
    };

    const handleAddVisualizerToCart = () => {
        if (!selectedProduct) return;

        addToCart({
            productId: selectedProduct.id,
            name: selectedProduct.name,
            brand: selectedProduct.brand,
            volume: selectedProduct.capacity || "5L",
            color: `${activeColor.name} (${activeColor.code})`,
            price: selectedProduct.price,
            quantity,
            image: selectedProduct.image,
        });

        setCartNotice(
            `✓ Đã thêm ${quantity} thùng "${selectedProduct.name}" màu ${activeColor.name} (${activeColor.code}) vào giỏ hàng!`
        );
    };

    const maxStock = selectedProduct && selectedProduct.stock > 0 ? selectedProduct.stock : 99;

    return (
        <main className="visualizer-page">
            <div className="visualizer-header">
                <span className="visualizer-badge">PAINT COLOR VISUALIZER</span>
                <h1>Thử Phối Màu Sơn Phòng Khách</h1>
                <p>
                    Chọn từng vùng tường hoặc trần nhà trên phòng mẫu, thử ngay 12 gam màu sơn theo tông hoặc áp dụng
                    nhanh các bộ phối màu gợi ý trước khi đặt mua.
                </p>
            </div>

            <div className="visualizer-layout">
                {/* CỘT TRÁI: PHÒNG MẪU SVG + COMBO GỢI Ý */}
                <div className="visualizer-left-col">
                    <RoomSvgCanvas
                        zoneColors={zoneColors}
                        activeZone={activeZone}
                        onSelectZone={setActiveZone}
                    />

                    <section className="visualizer-presets-card">
                        <div className="visualizer-presets-header">
                            <h2>Bộ phối màu gợi ý</h2>
                            <button
                                type="button"
                                className="visualizer-reset-btn"
                                onClick={handleResetDefault}
                            >
                                ↺ Đặt lại màu mặc định
                            </button>
                        </div>

                        <div className="visualizer-presets-grid">
                            {COLOR_COMBO_PRESETS.map((preset) => {
                                const mainColor = findPaintColorById(preset.colors.mainWallId);
                                const accentColor = findPaintColorById(preset.colors.accentWallId);
                                const ceilingColor = findPaintColorById(preset.colors.ceilingId);

                                const isCurrentPreset =
                                    zoneColors.mainWall.id === mainColor.id &&
                                    zoneColors.accentWall.id === accentColor.id &&
                                    zoneColors.ceiling.id === ceilingColor.id;

                                return (
                                    <button
                                        key={preset.id}
                                        type="button"
                                        className={`visualizer-preset-btn ${
                                            isCurrentPreset ? "is-active" : ""
                                        }`}
                                        onClick={() => handleApplyPreset(preset)}
                                    >
                                        <div className="visualizer-preset-top">
                                            <strong>{preset.name}</strong>
                                            <span className="visualizer-preset-dots" aria-hidden="true">
                                                <span
                                                    className="visualizer-preset-dot"
                                                    style={{ backgroundColor: mainColor.hex }}
                                                />
                                                <span
                                                    className="visualizer-preset-dot"
                                                    style={{ backgroundColor: accentColor.hex }}
                                                />
                                                <span
                                                    className="visualizer-preset-dot"
                                                    style={{ backgroundColor: ceilingColor.hex }}
                                                />
                                            </span>
                                        </div>
                                        <span className="visualizer-preset-style">{preset.style}</span>
                                        <p className="visualizer-preset-desc">{preset.description}</p>
                                    </button>
                                );
                            })}
                        </div>
                    </section>
                </div>

                {/* CỘT PHẢI: BẢNG CHỌN MÀU + ĐẶT MUA SẢN PHẨM KÈM MÀU */}
                <div className="visualizer-right-col">
                    <ColorSwatchPicker
                        activeZone={activeZone}
                        selectedColor={activeColor}
                        colors={PAINT_COLORS}
                        onSelectColor={handleSelectColor}
                    />

                    <section className="visualizer-order-card">
                        <h2>Chọn sản phẩm sơn cho màu này</h2>
                        <p className="visualizer-order-subtitle">
                            Màu của vùng đang chọn sẽ được gắn trực tiếp vào sản phẩm khi bạn thêm vào giỏ hàng.
                        </p>

                        <div className="visualizer-selected-color-bar">
                            <span
                                className="visualizer-selected-color-dot"
                                style={{ backgroundColor: activeColor.hex }}
                                aria-hidden="true"
                            />
                            <span>
                                <strong>{ZONE_LABELS[activeZone]}:</strong> {activeColor.name} ({activeColor.code})
                            </span>
                        </div>

                        {loadingProducts ? (
                            <p style={{ fontSize: "14px", color: "#6b7280" }}>Đang tải danh sách sơn...</p>
                        ) : (
                            <>
                                <div className="visualizer-form-group">
                                    <label htmlFor="visualizer-product-select">Dòng sơn áp dụng</label>
                                    <select
                                        id="visualizer-product-select"
                                        className="visualizer-select"
                                        value={selectedProduct ? String(selectedProduct.id) : ""}
                                        onChange={(e) => handleProductChange(e.target.value)}
                                    >
                                        {products.map((product) => (
                                            <option key={product.id} value={String(product.id)}>
                                                {product.name} ({product.brand} • {product.capacity})
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {selectedProduct && (
                                    <div className="visualizer-product-preview">
                                        <div>
                                            <strong>{selectedProduct.name}</strong>
                                            <small>
                                                {selectedProduct.brand} • {selectedProduct.paintType} •{" "}
                                                {selectedProduct.capacity}
                                            </small>
                                        </div>
                                        <span className="visualizer-product-price">
                                            {selectedProduct.price.toLocaleString("vi-VN")}đ
                                        </span>
                                    </div>
                                )}

                                <div className="visualizer-qty-row">
                                    <label>Số lượng (thùng)</label>
                                    <div className="visualizer-qty-stepper">
                                        <button
                                            type="button"
                                            onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                                            aria-label="Giảm số lượng"
                                        >
                                            -
                                        </button>
                                        <span>{quantity}</span>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setQuantity((prev) => Math.min(maxStock, prev + 1))
                                            }
                                            aria-label="Tăng số lượng"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <div className="visualizer-order-actions">
                                    <button
                                        type="button"
                                        className="visualizer-add-cart-btn"
                                        disabled={!selectedProduct}
                                        onClick={handleAddVisualizerToCart}
                                    >
                                        Thêm màu {activeColor.code} vào giỏ hàng
                                    </button>

                                    {cartNotice && (
                                        <div className="visualizer-cart-feedback">
                                            <span>{cartNotice}</span>
                                            <Link to="/cart" className="visualizer-go-cart-link">
                                                Xem giỏ hàng →
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            </>
                        )}
                    </section>
                </div>
            </div>
        </main>
    );
}

export default ColorVisualizerPage;