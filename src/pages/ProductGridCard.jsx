// ✅ src/pages/ProductGridCard.jsx
import React from "react";
import { Box, Typography, Stack, Chip } from "@mui/material";
import WishlistButton from "../components/wishList/WishlistButton";

export default function ProductGridCard({ p, onOpen, t }) {
  const img = p?.images?.[0]?.url || "https://picsum.photos/seed/grid/700/900";
  const price = p?.priceAfterDiscount ?? p?.price ?? 0;

  const discount =
    p?.priceAfterDiscount && p?.price && p.priceAfterDiscount < p.price
      ? Math.round(((p.price - p.priceAfterDiscount) / p.price) * 100)
      : 0;

  const inStock = (p?.quantity ?? 0) > 0;

  return (
    <Box
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " " ? onOpen() : null)}
      sx={{
        cursor: "pointer",
        borderRadius: 2,
        overflow: "hidden",
        border: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
        position: "relative",
        transition: "transform .2s ease, box-shadow .2s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: (theme) =>
            theme.palette.mode === "dark"
              ? "0 18px 55px rgba(0,0,0,0.45)"
              : "0 16px 45px rgba(0,0,0,0.12)",
        },
      }}
    >
      {discount > 0 && (
        <Box
          sx={{
            position: "absolute",
            top: 10,
            insetInlineStart: 10,
            zIndex: 2,
            px: 1,
            py: 0.4,
            borderRadius: 999,
            fontWeight: 900,
            fontSize: 12,
            bgcolor: "rgba(255,107,0,0.92)",
            color: "#fff",
          }}
        >
          -{discount}%
        </Box>
      )}
      <Box component="img" src={img} alt={p?.title} sx={{ width: "100%", height: 220, objectFit: "cover" }} />
      <Box
        sx={{
          position: "absolute",
          top: 8,
          insetInlineEnd: 8, // RTL / LTR friendly
          zIndex: 3,
        }}
        onClick={(e) => e.stopPropagation()} // مهم جدا
      >
        <Box
          sx={{
            position: "absolute",
            top: 8,
            insetInlineEnd: 8,
            zIndex: 3,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <WishlistButton productId={p._id} isInWishlist={p.isInWishlist} />
        </Box>
      </Box>
      <Box sx={{ p: 1.2 }}>

        <Typography sx={{ fontWeight: 950 }} fontSize={13} noWrap title={p?.title}>
          {p?.title}
        </Typography>

        <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: "wrap" }}>
          <Chip size="small" variant="outlined" label={t(`type_${p?.type || "other"}`)} />
          <Chip size="small" color={inStock ? "success" : "error"} label={inStock ? t("inStock") : t("outOfStock")} />
        </Stack>

        <Typography sx={{ fontWeight: 900, mt: 1 }} color="primary" fontSize={13}>
          {price} {t("currency")}
          {p?.priceAfterDiscount ? (
            <Typography component="span" sx={{ mx: 1, opacity: 0.6, textDecoration: "line-through" }} fontSize={12}>
              {p.price} {t("currency")}
            </Typography>
          ) : null}

        </Typography>

      </Box>

    </Box>
  );
}
