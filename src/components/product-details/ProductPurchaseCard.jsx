// src/components/product-details/ProductPurchaseCard.jsx
import React, { useMemo } from "react";
import {
  Paper,
  Stack,
  Typography,
  Divider,
  ToggleButtonGroup,
  ToggleButton,
  IconButton,
  TextField,
  Button,
  Chip,
  Box,
  Tooltip,
} from "@mui/material";
import ShareIcon from "@mui/icons-material/Share";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { useTheme } from "@mui/material/styles";
import { useTranslation } from "react-i18next";
import { toast } from "react-hot-toast";
 
 
 
import WishlistButton from "../wishList/WishlistButton";
import ColorDot from "./ColorDot";

import { colorToHex } from "../../utils/product/colors";
import { getUnitPrice, getOldPrice, getDiscountPct } from "../../utils/product/pricing";
import { shareProduct } from "../../utils/product/shareProduct";

export default function ProductPurchaseCard({
  product,
  sizes,
  colorsNames,
  size,
  onSize,
  colorName,
  onColor,
  qty,
  onQty,
  onAddToCart,
  children,
}) {
  const theme = useTheme();
  const { t } = useTranslation();

  const available = Math.max(0, Number(product?.quantity ?? 0));
  const inStock = available > 0;

  const unitPrice = getUnitPrice(product);
  const oldPrice = getOldPrice(product);

  const discountPct = useMemo(() => getDiscountPct(oldPrice, unitPrice), [oldPrice, unitPrice]);

  const selectedColorLabel = colorName || colorsNames?.[0] || "";

  const clampQty = (n) => {
    const parsed = Number.isFinite(n) ? n : 1;
    const min = 1;
    const max = Math.max(1, available || 1); // لو مش متاح هنخليها 1 بس والزرار disabled
    return Math.min(Math.max(parsed, min), max);
  };

  const handleQtyChange = (next) => {
    // next ممكن يبقى رقم أو فانكشن
    if (typeof next === "function") {
      onQty((prev) => clampQty(next(prev)));
      return;
    }
    onQty(clampQty(next));
  };

const handleShare = () => {
  const unitPrice = getUnitPrice(product);
  shareProduct({
    title: product?.title,
    description: product?.description,
    url: window.location.href,
    imageUrl: product?.images?.[0]?.url,
    priceText: unitPrice ? `${unitPrice} ${t("egp", "EGP")}` : "",
  });
};

  const handleAddClick = () => {
    if (!inStock) return;

    // ✅ لو qty أكبر من المتاح عدلها قبل الإضافة
    const safeQty = clampQty(qty);
    if (safeQty !== qty) onQty(safeQty);

    onAddToCart?.();
  };

  const canIncrease = inStock && qty < available;
  const canDecrease = qty > 1;

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        position: { md: "sticky" },
        top: { md: 16 },
        bgcolor: theme.palette.mode === "dark" ? "rgba(255,255,255,0.03)" : "background.paper",
      }}
    >
      <Stack spacing={1}>
        {/* Price */}
        <Stack direction="row" alignItems="center" spacing={1} flexWrap="wrap">
          <Typography variant="h4" sx={{ fontWeight: 900 }}>
            {unitPrice} {t("egp", "EGP")}
          </Typography>

          {oldPrice ? (
            <Typography variant="body1" sx={{ textDecoration: "line-through", opacity: 0.7 }}>
              {oldPrice} {t("egp", "EGP")}
            </Typography>
          ) : null}

          {discountPct > 0 ? <Chip size="small" color="error" label={`-${discountPct}%`} /> : null}
        </Stack>

        <Typography variant="body2" sx={{ opacity: 0.85 }}>
          {product?.description || ""}
        </Typography>

        <Divider sx={{ my: 2 }} />

        {/* Sizes */}
        {sizes?.length ? (
          <Stack spacing={1}>
            <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>
              {t("size", "Size")}
            </Typography>

            <ToggleButtonGroup
              exclusive
              value={size}
              onChange={(_, v) => v && onSize(v)}
              sx={{
                flexWrap: "wrap",
                gap: 1,
                "& .MuiToggleButton-root": {
                  borderRadius: 2,
                  borderColor: "divider",
                  px: 2,
                  py: 1,
                  fontWeight: 800,
                },
              }}
            >
              {sizes.map((s) => (
                <ToggleButton key={s} value={s}>
                  {s}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
          </Stack>
        ) : null}

        {/* Colors */}
        {colorsNames?.length ? (
          <Stack spacing={1} sx={{ mt: sizes?.length ? 2 : 0 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>
              {t("color", "Color")}
            </Typography>

            <Stack direction="row" spacing={1.2} alignItems="center" flexWrap="wrap">
              {colorsNames.map((name) => {
                const hex = colorToHex(name);
                const selected = name === colorName;
                return (
                  <ColorDot
                    key={name}
                    hex={hex}
                    selected={selected}
                    onClick={() => onColor(name)}
                    label={`color-${name}`}
                  />
                );
              })}
            </Stack>

            <Typography variant="caption" sx={{ opacity: 0.8 }}>
              {t("selected", "Selected")}: {selectedColorLabel}
            </Typography>
          </Stack>
        ) : null}

        {/* Qty */}
        <Stack spacing={1} sx={{ mt: 2 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>
            {t("quantity", "Quantity")}
          </Typography>

          <Stack direction="row" spacing={1} alignItems="center">
            <IconButton
              onClick={() => handleQtyChange((q) => q - 1)}
              size="small"
              disabled={!canDecrease}
              sx={{
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2,
              }}
            >
              <RemoveIcon />
            </IconButton>

            <TextField
              value={qty}
              onBlur={() => handleQtyChange(qty)} // ✅ يعيد clamp لو كتب رقم كبير
              onChange={(e) => {
                const raw = e.target.value;
                const n = parseInt(raw || "1", 10);
                handleQtyChange(Number.isFinite(n) ? n : 1);
              }}
              size="small"
              disabled={!inStock}
              inputProps={{
                inputMode: "numeric",
                style: { textAlign: "center", width: 56 },
              }}
              helperText={
                inStock
                  ? qty >= available
                    ? t("maxQty", "Max reached")
                    : " "
                  : t("outOfStock", "Out of Stock")
              }
            />

            <IconButton
              onClick={() => handleQtyChange((q) => q + 1)}
              size="small"
              disabled={!canIncrease}
              sx={{
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2,
              }}
            >
              <AddIcon />
            </IconButton>

            <Typography variant="caption" sx={{ opacity: 0.75, ml: 1 }}>
              {t("available", "Available")}: {available}
            </Typography>
          </Stack>
        </Stack>

        {/* Actions */}
        <Stack direction="row" spacing={1.2} sx={{ mt: 2 }}>
          <Button
            fullWidth
            size="large"
            variant="contained"
            startIcon={<AddShoppingCartIcon />}
            disabled={!inStock}
            sx={{ borderRadius: 2, fontWeight: 900, py: 1.2 }}
            onClick={handleAddClick}
          >
            {t("addToCart", "Add to Cart")}
          </Button>

          <WishlistButton productId={product._id} />

          <Tooltip title={t("share", "Share")}>
            <IconButton
             onClick={handleShare} 
              sx={{ border: "1px solid", borderColor: "divider", borderRadius: 2 }}
              aria-label="share"
            >
              <ShareIcon />
            </IconButton>
          </Tooltip>

          {/* زر copy اختياري (لو تحب تشيله احذفه) */}
          <Tooltip title={t("copyLink", "Copy link")}>
            <IconButton
              onClick={async () => {
                try {
                  await navigator.clipboard?.writeText?.(window.location.href);
                  toast.success(t("linkCopied", "Link copied 📋"));
                } catch {
                  toast.error(t("copyFailed", "Copy failed"));
                }
              }}
              sx={{ border: "1px solid", borderColor: "divider", borderRadius: 2 }}
              aria-label="copy-link"
            >
              <ContentCopyIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>

        <Divider sx={{ my: 2 }} />

        {/* Tabs content injected */}
        <Box>{children}</Box>
      </Stack>
    </Paper>
  );
}
