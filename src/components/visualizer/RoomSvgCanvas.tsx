import type { KeyboardEvent } from "react";
import { ZONE_LABELS } from "../../data/paintColors";
import type { RoomZoneColors, RoomZoneKey } from "../../types/paintColor";

interface RoomSvgCanvasProps {
    zoneColors: RoomZoneColors;
    activeZone: RoomZoneKey;
    onSelectZone: (zone: RoomZoneKey) => void;
}

const ZONE_ORDER: RoomZoneKey[] = ["mainWall", "accentWall", "ceiling"];

function RoomSvgCanvas({
                           zoneColors,
                           activeZone,
                           onSelectZone,
                       }: RoomSvgCanvasProps) {
    const handleZoneKeyDown = (
        e: KeyboardEvent<SVGGElement>,
        zone: RoomZoneKey
    ) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelectZone(zone);
        }
    };

    return (
        <div className="visualizer-room-card">
            <div className="visualizer-room-hint">
                <span>💡 Nhấp trực tiếp vào <strong>Trần nhà</strong>, <strong>Tường chính</strong> hoặc <strong>Tường điểm nhấn</strong> trên hình để chọn vùng cần sơn</span>
            </div>

            <div className="visualizer-svg-frame">
                <svg
                    viewBox="0 0 800 500"
                    className="visualizer-room-svg"
                    role="img"
                    aria-label="Mô phỏng phòng khách thử phối màu sơn"
                >
                    {/* 1. TRẦN NHÀ (ceiling) */}
                    <g
                        className="visualizer-svg-zone"
                        role="button"
                        tabIndex={0}
                        aria-label={`Chọn vùng ${ZONE_LABELS.ceiling}`}
                        onClick={() => onSelectZone("ceiling")}
                        onKeyDown={(e) => handleZoneKeyDown(e, "ceiling")}
                    >
                        <title>{ZONE_LABELS.ceiling}: {zoneColors.ceiling.name} ({zoneColors.ceiling.code})</title>
                        <polygon
                            points="0,0 800,0 640,95 160,95"
                            fill={zoneColors.ceiling.hex}
                            stroke={activeZone === "ceiling" ? "#ea580c" : "#cbd5e1"}
                            strokeWidth={activeZone === "ceiling" ? 4 : 1.5}
                            strokeDasharray={activeZone === "ceiling" ? "8 5" : undefined}
                        />
                        {/* Đèn trần trang trí */}
                        <g pointerEvents="none">
                            <ellipse cx="400" cy="42" rx="46" ry="12" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
                            <ellipse cx="400" cy="45" rx="30" ry="7" fill="#fef3c7" />
                        </g>
                    </g>

                    {/* 2. TƯỜNG CHÍNH - HAI BÊN TRÁI & PHẢI (mainWall) */}
                    <g
                        className="visualizer-svg-zone"
                        role="button"
                        tabIndex={0}
                        aria-label={`Chọn vùng ${ZONE_LABELS.mainWall}`}
                        onClick={() => onSelectZone("mainWall")}
                        onKeyDown={(e) => handleZoneKeyDown(e, "mainWall")}
                    >
                        <title>{ZONE_LABELS.mainWall}: {zoneColors.mainWall.name} ({zoneColors.mainWall.code})</title>
                        {/* Tường bên trái */}
                        <polygon
                            points="0,0 160,95 160,385 0,460"
                            fill={zoneColors.mainWall.hex}
                            stroke={activeZone === "mainWall" ? "#ea580c" : "#cbd5e1"}
                            strokeWidth={activeZone === "mainWall" ? 4 : 1.5}
                            strokeDasharray={activeZone === "mainWall" ? "8 5" : undefined}
                        />
                        {/* Lớp tạo chiều sâu ánh sáng tường trái */}
                        <polygon
                            points="0,0 160,95 160,385 0,460"
                            fill="#000000"
                            opacity="0.06"
                            pointerEvents="none"
                        />

                        {/* Tường bên phải */}
                        <polygon
                            points="800,0 640,95 640,385 800,460"
                            fill={zoneColors.mainWall.hex}
                            stroke={activeZone === "mainWall" ? "#ea580c" : "#cbd5e1"}
                            strokeWidth={activeZone === "mainWall" ? 4 : 1.5}
                            strokeDasharray={activeZone === "mainWall" ? "8 5" : undefined}
                        />
                        {/* Lớp tạo chiều sâu ánh sáng tường phải */}
                        <polygon
                            points="800,0 640,95 640,385 800,460"
                            fill="#000000"
                            opacity="0.09"
                            pointerEvents="none"
                        />

                        {/* Cửa sổ bên tường trái */}
                        <g pointerEvents="none">
                            <polygon
                                points="35,115 125,148 125,315 35,342"
                                fill="#e0f2fe"
                                stroke="#ffffff"
                                strokeWidth="6"
                            />
                            <line x1="80" y1="131" x2="80" y2="328" stroke="#ffffff" strokeWidth="4" />
                            <line x1="35" y1="228" x2="125" y2="232" stroke="#ffffff" strokeWidth="4" />
                        </g>
                    </g>

                    {/* 3. TƯỜNG ĐIỂM NHẤN - MẢNG TƯỜNG GIỮA (accentWall) */}
                    <g
                        className="visualizer-svg-zone"
                        role="button"
                        tabIndex={0}
                        aria-label={`Chọn vùng ${ZONE_LABELS.accentWall}`}
                        onClick={() => onSelectZone("accentWall")}
                        onKeyDown={(e) => handleZoneKeyDown(e, "accentWall")}
                    >
                        <title>{ZONE_LABELS.accentWall}: {zoneColors.accentWall.name} ({zoneColors.accentWall.code})</title>
                        <rect
                            x="160"
                            y="95"
                            width="480"
                            height="290"
                            fill={zoneColors.accentWall.hex}
                            stroke={activeZone === "accentWall" ? "#ea580c" : "#cbd5e1"}
                            strokeWidth={activeZone === "accentWall" ? 4 : 1.5}
                            strokeDasharray={activeZone === "accentWall" ? "8 5" : undefined}
                        />
                    </g>

                    {/* SÀN GỖ & LEN TƯỜNG (Không click đổi màu) */}
                    <g pointerEvents="none">
                        {/* Len chân tường */}
                        <polygon points="0,446 160,375 160,385 0,460" fill="#f1f5f9" />
                        <rect x="160" y="375" width="480" height="10" fill="#f8fafc" />
                        <polygon points="640,375 800,446 800,460 640,385" fill="#e2e8f0" />

                        {/* Sàn gỗ */}
                        <polygon points="0,460 160,385 640,385 800,460 800,500 0,500" fill="#d6b38c" />
                        <line x1="160" y1="385" x2="80" y2="500" stroke="#c09a70" strokeWidth="1.5" opacity="0.6" />
                        <line x1="320" y1="385" x2="290" y2="500" stroke="#c09a70" strokeWidth="1.5" opacity="0.6" />
                        <line x1="480" y1="385" x2="510" y2="500" stroke="#c09a70" strokeWidth="1.5" opacity="0.6" />
                        <line x1="640" y1="385" x2="720" y2="500" stroke="#c09a70" strokeWidth="1.5" opacity="0.6" />

                        {/* Thảm trải sàn */}
                        <polygon points="210,415 590,415 640,478 160,478" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
                    </g>

                    {/* NỘI THẤT PHÒNG KHÁCH (pointerEvents="none" để không cản click vào tường) */}
                    <g pointerEvents="none">
                        {/* Hai bức tranh treo tường */}
                        <rect x="295" y="142" width="90" height="110" rx="4" fill="#ffffff" stroke="#475569" strokeWidth="4" />
                        <rect x="308" y="155" width="64" height="84" fill="#fef3c7" />
                        <circle cx="340" cy="186" r="14" fill="#f59e0b" opacity="0.85" />
                        <path d="M312 232 L334 202 L352 222 L364 208 L370 232 Z" fill="#d97706" opacity="0.65" />

                        <rect x="415" y="142" width="90" height="110" rx="4" fill="#ffffff" stroke="#475569" strokeWidth="4" />
                        <rect x="428" y="155" width="64" height="84" fill="#e0f2fe" />
                        <circle cx="460" cy="184" r="12" fill="#38bdf8" opacity="0.8" />
                        <path d="M432 232 L456 198 L488 232 Z" fill="#0284c7" opacity="0.55" />

                        {/* Ghế sofa */}
                        <rect x="235" y="295" width="330" height="80" rx="14" fill="#64748b" />
                        <rect x="248" y="332" width="148" height="44" rx="8" fill="#94a3b8" />
                        <rect x="404" y="332" width="148" height="44" rx="8" fill="#94a3b8" />
                        <rect x="225" y="325" width="26" height="62" rx="8" fill="#475569" />
                        <rect x="549" y="325" width="26" height="62" rx="8" fill="#475569" />
                        <rect x="252" y="382" width="12" height="16" rx="2" fill="#334155" />
                        <rect x="536" y="382" width="12" height="16" rx="2" fill="#334155" />

                        {/* Gối tựa sofa */}
                        <rect x="260" y="305" width="38" height="34" rx="7" fill="#fbbf24" transform="rotate(-6 279 322)" />
                        <rect x="502" y="305" width="38" height="34" rx="7" fill="#f97316" transform="rotate(6 521 322)" />

                        {/* Bàn trà phía trước */}
                        <ellipse cx="400" cy="422" rx="78" ry="18" fill="#78350f" />
                        <ellipse cx="400" cy="417" rx="78" ry="17" fill="#92400e" />
                        <rect x="358" y="432" width="8" height="22" rx="3" fill="#451a03" />
                        <rect x="434" y="432" width="8" height="22" rx="3" fill="#451a03" />
                        {/* Lọ hoa nhỏ trên bàn */}
                        <rect x="392" y="394" width="16" height="20" rx="5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
                        <circle cx="400" cy="390" r="8" fill="#4ade80" />

                        {/* Chậu cây góc phải */}
                        <polygon points="600,360 634,360 628,395 606,395" fill="#b45309" />
                        <ellipse cx="617" cy="336" rx="18" ry="26" fill="#16a34a" />
                        <ellipse cx="604" cy="346" rx="12" ry="18" fill="#22c55e" />
                        <ellipse cx="630" cy="346" rx="12" ry="18" fill="#15803d" />
                    </g>
                </svg>
            </div>

            {/* Thanh chọn nhanh & hiển thị màu của 3 vùng */}
            <div className="visualizer-zone-legend">
                {ZONE_ORDER.map((zone) => {
                    const color = zoneColors[zone];
                    const isActive = activeZone === zone;
                    return (
                        <button
                            key={zone}
                            type="button"
                            className={`visualizer-zone-pill ${isActive ? "is-active" : ""}`}
                            onClick={() => onSelectZone(zone)}
                        >
                            <span
                                className="visualizer-zone-swatch"
                                style={{ backgroundColor: color.hex }}
                                aria-hidden="true"
                            />
                            <span className="visualizer-zone-meta">
                                <strong>{ZONE_LABELS[zone]}</strong>
                                <small>{color.name} ({color.code})</small>
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

export default RoomSvgCanvas;