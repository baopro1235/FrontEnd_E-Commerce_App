import { useState } from "react";
import { TONE_FILTER_OPTIONS, ZONE_LABELS } from "../../data/paintColors";
import type {
    ColorToneFilter,
    PaintColor,
    RoomZoneKey,
} from "../../types/paintColor";

interface ColorSwatchPickerProps {
    activeZone: RoomZoneKey;
    selectedColor: PaintColor;
    colors: PaintColor[];
    onSelectColor: (color: PaintColor) => void;
}

function ColorSwatchPicker({
                               activeZone,
                               selectedColor,
                               colors,
                               onSelectColor,
                           }: ColorSwatchPickerProps) {
    const [activeTone, setActiveTone] = useState<ColorToneFilter>("all");

    const filteredColors =
        activeTone === "all"
            ? colors
            : colors.filter((color) => color.tone === activeTone);

    return (
        <div className="visualizer-picker-card">
            {/* 1. Thông tin vùng và màu đang chọn */}
            <div className="visualizer-active-summary">
                <div className="visualizer-active-header">
                    <span className="visualizer-step-badge">Đang chỉnh màu cho</span>
                    <h3>{ZONE_LABELS[activeZone]}</h3>
                </div>

                <div className="visualizer-current-color">
                    <span
                        className="visualizer-current-preview"
                        style={{ backgroundColor: selectedColor.hex }}
                        aria-hidden="true"
                    />
                    <div className="visualizer-current-details">
                        <strong>{selectedColor.name}</strong>
                        <div className="visualizer-current-codes">
                            <span>Mã sơn: {selectedColor.code}</span>
                            <span>•</span>
                            <span>{selectedColor.hex}</span>
                        </div>
                        <p>{selectedColor.description}</p>
                    </div>
                </div>
            </div>

            {/* 2. Bộ lọc theo tông màu */}
            <div className="visualizer-tone-section">
                <span className="visualizer-section-subtitle">Lọc theo tông màu</span>
                <div className="visualizer-tone-filters" role="group" aria-label="Lọc màu theo tông">
                    {TONE_FILTER_OPTIONS.map((option) => (
                        <button
                            key={option.value}
                            type="button"
                            className={`visualizer-tone-btn ${
                                activeTone === option.value ? "is-active" : ""
                            }`}
                            onClick={() => setActiveTone(option.value)}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* 3. Lưới bảng màu */}
            <div className="visualizer-swatch-grid">
                {filteredColors.map((color) => {
                    const isSelected = color.id === selectedColor.id;
                    return (
                        <button
                            key={color.id}
                            type="button"
                            className={`visualizer-swatch-item ${isSelected ? "is-selected" : ""}`}
                            onClick={() => onSelectColor(color)}
                            title={`${color.name} (${color.code})`}
                            aria-pressed={isSelected}
                        >
                            <span
                                className="visualizer-swatch-box"
                                style={{ backgroundColor: color.hex }}
                            >
                                {isSelected && (
                                    <span className="visualizer-swatch-check" aria-hidden="true">
                                        ✓
                                    </span>
                                )}
                            </span>
                            <span className="visualizer-swatch-name">{color.name}</span>
                            <span className="visualizer-swatch-code">{color.code}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

export default ColorSwatchPicker;