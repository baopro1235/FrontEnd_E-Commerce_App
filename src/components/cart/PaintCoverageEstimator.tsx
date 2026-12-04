import { useState } from "react";
import type { CartItem } from "../../types/cart";
import { calculatePaintCoverage } from "../../utils/paintCoverage";

const COAT_OPTIONS = [1, 2, 3];

interface PaintCoverageEstimatorProps {
  items: CartItem[];
}

// uoc tinh nhanh dien tich son phu tuong theo luong son da chon
export default function PaintCoverageEstimator({
  items,
}: PaintCoverageEstimatorProps) {
  const [coats, setCoats] = useState(2);
  const [targetAreaInput, setTargetAreaInput] = useState("");

  const parsedArea = Number.parseFloat(targetAreaInput);
  const targetArea =
    Number.isFinite(parsedArea) && parsedArea > 0 ? parsedArea : 0;
  const coverage = calculatePaintCoverage(items, coats, targetArea);

  return (
    <section
      className="card shadow-sm mt-3"
      aria-label="Ước tính diện tích sơn phủ"
    >
      <div className="card-body">
        <div className="mb-3">
          <h2 className="h6 mb-1">Ước tính diện tích sơn phủ</h2>
          <p className="small text-muted mb-0">
            Tính theo các sản phẩm đang chọn (~10 m²/lít/lớp)
          </p>
        </div>

        <div className="row g-3 align-items-end">
          <div className="col-sm-6">
            <div className="form-label small fw-medium mb-1">Số lớp sơn</div>
            <div className="btn-group btn-group-sm" role="group" aria-label="Chọn số lớp sơn">
              {COAT_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`btn ${
                    coats === option ? "btn-primary" : "btn-outline-secondary"
                  }`}
                  onClick={() => setCoats(option)}
                >
                  {option} lớp
                </button>
              ))}
            </div>
          </div>

          <div className="col-sm-6">
            <label
              htmlFor="target-wall-area"
              className="form-label small fw-medium mb-1"
            >
              Diện tích tường cần sơn (m²)
            </label>
            <input
              id="target-wall-area"
              type="number"
              min={0}
              className="form-control form-control-sm"
              placeholder="VD: 120"
              value={targetAreaInput}
              onChange={(e) => setTargetAreaInput(e.target.value)}
            />
          </div>
        </div>

        <div className="bg-light border rounded p-2 px-3 mt-3 d-flex flex-wrap justify-content-between gap-2 small">
          <span>
            Tổng dung tích đã chọn:{" "}
            <strong>{coverage.totalLiters} lít</strong>
          </span>
          <span>
            Diện tích phủ ước tính ({coats} lớp):{" "}
            <strong className="text-primary">
              ~{coverage.estimatedArea} m²
            </strong>
          </span>
        </div>

        {targetArea > 0 && (
          <div
            className={`alert ${
              coverage.isEnough ? "alert-success" : "alert-warning"
            } py-2 px-3 mt-2 mb-0 small`}
            role="status"
          >
            {coverage.isEnough
              ? `Lượng sơn đang chọn đã đủ cho ${targetArea} m² (${coats} lớp).`
              : `Cần khoảng ${coverage.requiredLiters} lít — hiện còn thiếu khoảng ${coverage.missingLiters} lít sơn.`}
          </div>
        )}
      </div>
    </section>
  );
}
