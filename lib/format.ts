const nairaFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

const compactFormatter = new Intl.NumberFormat("en-NG", {
  notation: "compact",
  maximumFractionDigits: 1,
});

/** Format a naira amount, e.g. 1480000000 → ₦1,480,000,000 */
export function formatNaira(amount: number): string {
  return nairaFormatter.format(amount);
}

/** Compact naira label, e.g. ₦1.48B */
export function formatNairaCompact(amount: number): string {
  return compactFormatter.format(amount);
}

/** Format floor area in square metres, e.g. 985 → 985 m² */
export function formatArea(area: number): string {
  return `${area.toLocaleString("en-NG")} m²`;
}
