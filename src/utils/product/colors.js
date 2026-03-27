// src/utils/product/colors.js

// ✅ IMPORTANT: keys lowercase لأن الباك بيعمل normalize toLowerCase()
export const COLOR_MAP = {
  black: "#111827",
  white: "#FFFFFF",
  gray: "#9CA3AF",
  red: "#EF4444",
  blue: "#3B82F6",
  green: "#22C55E",
  yellow: "#EAB308",
  pink: "#EC4899",
  purple: "#8B5CF6",
  brown: "#8B5A2B",
};

export function normalizeColorName(name) {
  return String(name || "").trim().toLowerCase();
}

export function colorToHex(name) {
  const n = normalizeColorName(name);
  return COLOR_MAP[n] || n; // لو جالك "#ff00aa" هيشتغل كـ hex
}
