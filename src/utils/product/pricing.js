// src/utils/product/pricing.js

export function getUnitPrice(product) {
  const p = product?.price ?? 0;
  const pad = product?.priceAfterDiscount;

  if (typeof pad === "number" && pad > 0 && pad < p) return pad;
  return p;
}

export function getOldPrice(product) {
  const p = product?.price ?? 0;
  const pad = product?.priceAfterDiscount;

  if (typeof pad === "number" && pad > 0 && pad < p) return p;
  return null;
}

export function getDiscountPct(oldPrice, unitPrice) {
  if (!oldPrice || !unitPrice) return 0;
  return Math.round(((oldPrice - unitPrice) / oldPrice) * 100);
}
