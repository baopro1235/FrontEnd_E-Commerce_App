import type { CartItem } from "../types/cart";

const COVERAGE_SQM_PER_LITER = 10;

export interface PaintCoverageResult {
  totalLiters: number;
  estimatedArea: number;
  requiredLiters: number;
  missingLiters: number;
  isEnough: boolean;
}

// tach so lit tu chuoi dung tich (vd "5 lít", "18L")
export function parseVolumeLiters(volume: string): number {
  const match = /\d+(?:[.,]\d+)?/.exec(volume);
  if (!match) return 0;

  const parsed = Number.parseFloat(match[0].replace(",", "."));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

// uoc tinh dien tich tuong phu duoc theo so lop son
export function calculatePaintCoverage(
  items: CartItem[],
  coats: number,
  targetArea: number,
): PaintCoverageResult {
  const safeCoats = Math.max(1, Math.min(3, Math.round(coats)));
  const rawLiters = items.reduce(
    (sum, item) => sum + parseVolumeLiters(item.volume) * item.quantity,
    0,
  );
  const totalLiters = Math.round(rawLiters * 10) / 10;
  const estimatedArea =
    Math.round(((totalLiters * COVERAGE_SQM_PER_LITER) / safeCoats) * 10) / 10;

  const requiredLiters =
    targetArea > 0
      ? Math.ceil(((targetArea * safeCoats) / COVERAGE_SQM_PER_LITER) * 10) / 10
      : 0;
  const missingLiters =
    targetArea > 0
      ? Math.max(0, Math.round((requiredLiters - totalLiters) * 10) / 10)
      : 0;
  const isEnough = targetArea <= 0 || totalLiters >= requiredLiters;

  return {
    totalLiters,
    estimatedArea,
    requiredLiters,
    missingLiters,
    isEnough,
  };
}
