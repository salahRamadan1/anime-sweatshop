// src/components/product-details/ProductHeader.jsx
import React from "react";
import { Stack, Breadcrumbs, Link, Typography, Rating, Chip, Box } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function ProductHeader({ product, isRTL, onGoHome, onGoProducts }) {
  const { t } = useTranslation();

  const safeTitle = product?.title || "";
  const inStock = (product?.quantity ?? 0) > 0;

  return (
    <Stack spacing={2} sx={{ mb: 1 }}>
      <Breadcrumbs
        separator={isRTL ? "‹" : "›"}
        sx={{ "& .MuiBreadcrumbs-separator": { opacity: 0.6 } }}
      >
        <Link underline="hover" color="inherit" sx={{ cursor: "pointer" }} onClick={onGoHome}>
          {t("home", "Home")}
        </Link>
        <Link underline="hover" color="inherit" sx={{ cursor: "pointer" }} onClick={onGoProducts}>
          {t("products", "Products")}
        </Link>
        <Typography color="text.primary" sx={{ fontWeight: 700 }}>
          {safeTitle}
        </Typography>
      </Breadcrumbs>

      <Typography variant="h4" sx={{ fontWeight: 900, lineHeight: 1.15 }}>
        {safeTitle}
      </Typography>

      <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
        <Rating value={Number(product?.ratingsAverage || 0)} precision={0.1} readOnly />
        <Typography variant="body2" sx={{ opacity: 0.8 }}>
          {(Number(product?.ratingsAverage || 0)).toFixed(1)} • {product?.ratingsQuantity || 0}{" "}
          {t("reviews", "reviews")}
        </Typography>

        <Box sx={{ mx: 1, opacity: 0.25 }}>•</Box>

        <Chip
          size="small"
          label={inStock ? t("inStock", "In Stock") : t("outOfStock", "Out of Stock")}
          color={inStock ? "success" : "default"}
          variant={inStock ? "filled" : "outlined"}
        />

        {product?.type ? <Chip size="small" variant="outlined" label={product.type} /> : null}
      </Stack>
    </Stack>
  );
}
