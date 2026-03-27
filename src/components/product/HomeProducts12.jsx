import React, { useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Stack,
  Button,
  Chip,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import ProductsGridSkeleton from "./ProductsGridSkeleton";
import { fetchHome12Products } from "../../features/products/productsActions";

export default function HomeProducts12() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language?.toLowerCase()?.startsWith("ar");
  const dir = isAr ? "rtl" : "ltr";

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { home12, home12Loading, home12Error } = useSelector((s) => s.products);

  useEffect(() => {
    // ✅ ثابت 12 من الباك
    dispatch(fetchHome12Products({ sort: "-createdAt" }));
  }, [dispatch, i18n.language]);

  return (
    <Box dir={dir} sx={{ py: { xs: 3, md: 5 } }}>
    
        {/* Header */}
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 1000 }}>
              {t("newArrivals") || t("allProducts")}
            </Typography>
            <Typography sx={{ opacity: 0.75, mt: 0.3 }} fontSize={13}>
              {t("home12Desc") || t("browseProducts")}
            </Typography>
          </Box>

          <Button
            onClick={() => navigate("/products")}
            variant="outlined"
            sx={{
              fontWeight: 900,
              textTransform: "none",
              borderRadius: 999,
              px: 2.2,
            }}
          >
            {t("viewAll")}
          </Button>
        </Stack>

        {/* Content */}
        {home12Loading ? (
          <ProductsGridSkeleton />
        ) : home12Error ? (
          <Typography color="error">{String(home12Error)}</Typography>
        ) : (home12 || []).length === 0 ? (
          <Typography sx={{ opacity: 0.8 }}>{t("noProducts")}</Typography>
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
              gap: 2,
            }}
          >
            {home12.map((p) => (
              <HomeProductCard
                key={p._id}
                p={p}
                onOpen={() => navigate(`/products/${p._id}`)}
              />
            ))}
          </Box>
        )}
  
    </Box>
  );
}

function HomeProductCard({ p, onOpen }) {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language?.toLowerCase()?.startsWith("ar");

  const img = p?.images?.[0]?.url || "https://picsum.photos/seed/home12/700/900";
  const price = p?.priceAfterDiscount ?? p?.price ?? 0;

  const discount =
    p?.priceAfterDiscount && p?.price && p.priceAfterDiscount < p.price
      ? Math.round(((p.price - p.priceAfterDiscount) / p.price) * 100)
      : 0;

  const out = (p?.quantity ?? 0) <= 0;

  return (
    <Box
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " " ? onOpen() : null)}
      sx={{
        cursor: "pointer",
        borderRadius: 1,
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
            left: isAr ? "auto" : 10,
            right: isAr ? 10 : "auto",
            zIndex: 2,
            px: 1,
            py: 0.4,
            borderRadius: 999,
            fontWeight: 1000,
            fontSize: 12,
            bgcolor: "rgba(255,107,0,0.92)",
            color: "#fff",
          }}
        >
          -{discount}%
        </Box>
      )}

      <Box component="img" src={img} alt={p?.title} sx={{ width: "100%", height: 220, objectFit: "cover" }} />

      <Box sx={{ p: 1.2 }}>
        <Typography sx={{ fontWeight: 950 }} fontSize={13} noWrap title={p?.title}>
          {p?.title}
        </Typography>

        <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: "wrap" }}>
          <Chip size="small" variant="outlined" label={p?.type} />
          {out ? (
            <Chip size="small" color="error" label={t("outOfStock")} />
          ) : (
            <Chip size="small" color="success" label={t("inStock")} />
          )}
        </Stack>

        <Typography sx={{ fontWeight: 900, mt: 1 }} color="primary" fontSize={13}>
          {price} {t("currency")}
          {p?.priceAfterDiscount ? (
            <Typography
              component="span"
              sx={{ mx: 1, opacity: 0.6, textDecoration: "line-through" }}
              fontSize={12}
            >
              {p.price} {t("currency")}
            </Typography>
          ) : null}
        </Typography>
      </Box>
    </Box>
  );
}
