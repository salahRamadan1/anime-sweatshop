// src/components/CoverflowBestSellers.jsx
import React, { useEffect, useMemo } from "react";
import {
  Box,
  Container,
  Typography,
  useTheme,
  Chip,
  Stack,
  Skeleton,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
 
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Navigation } from "swiper/modules";
 
 
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { fetchBestSellers } from "../../features/products/productsActions";
import { useNavigate } from "react-router-dom";

export default function CoverflowBestSellers() {
  const theme = useTheme();
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();

  const isAr = i18n.language?.startsWith("ar");
  const dir = isAr ? "rtl" : "ltr";
  const isDark = theme.palette.mode === "dark";

  const { bestSellers, loading, error } = useSelector((s) => s.products); // اسم slice عندك

  useEffect(() => {
    dispatch(fetchBestSellers({ best: 8, page: 1, limit: 12 }));
  }, [dispatch]);

  const products = useMemo(() => bestSellers || [], [bestSellers]);

  return (
    <Box sx={{ py: { xs: 4, md: 6 } }} dir={dir}>
    
        <Typography sx={{ fontWeight: 1000, letterSpacing: 0.5, mb: 2 }} variant="h5">
          {t("bestSellers")}
        </Typography>

        <Box
          sx={{
            borderRadius: 4,
            p: { xs: 1.5, md: 2.5 },
            bgcolor: isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)",
            border: `1px solid ${theme.palette.divider}`,
          }}
        >
          {loading ? (
            <SliderSkeleton />
          ) : error ? (
            <Typography color="error" sx={{ py: 2 }}>
              {String(error)}
            </Typography>
          ) : products.length === 0 ? (
            <Typography sx={{ py: 2, opacity: 0.8 }}>
              {t("noBestSellers")}
            </Typography>
          ) : (
            <Swiper
              modules={[EffectCoverflow, Pagination, Navigation]}
              effect="coverflow"
              grabCursor
              centeredSlides
              slidesPerView="auto"
              dir={dir}
              pagination={{ clickable: true }}
              navigation
              style={{ padding: "32px 0 46px" }}
              key={dir} // مهم جدًا لتغيير RTL/LTR
              initialSlide={Math.floor(products.length / 2)}
              coverflowEffect={{
                rotate: 0,
                stretch: 0,
                depth: 160,
                modifier: 2.5,
                slideShadows: false,
              }}
            >
              {products.map((p) => (
                <SwiperSlide key={p._id} style={{ width: 270, maxWidth: "80vw" }}>
                  <ProductCard p={p} />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </Box>
   
    </Box>
  );
}

function getProductImage(p) {
  return p?.images?.[0]?.url || "https://picsum.photos/seed/placeholder/700/900";
}

function getFinalPrice(p) {
  return p?.priceAfterDiscount ?? p?.price ?? 0;
}

function getDiscountPercent(p) {
  const price = Number(p?.price || 0);
  const after = Number(p?.priceAfterDiscount || 0);
  if (!after || !price || after >= price) return 0;
  return Math.round(((price - after) / price) * 100);
}

function stockLabel(qty, t) {
  if (qty <= 0) return { text: t("outOfStock"), color: "error" };
  if (qty <= 5) return { text: t("lowStock"), color: "warning" };
  return { text: t("inStock"), color: "success" };
}

function ProductCard({ p }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const isAr = i18n.language?.startsWith("ar");
  const img = getProductImage(p);
  const finalPrice = getFinalPrice(p);
  const discount = getDiscountPercent(p);
  const stock = stockLabel(Number(p?.quantity || 0), t);

  return (
    <Box
      role="button"
      tabIndex={0}
      onClick={() => navigate(`/products/${p._id}`)} // ✅ بالـid
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") navigate(`/products/${p._id}`);
      }}
      sx={{
        cursor: "pointer",
        borderRadius: 2,
        overflow: "hidden",
        bgcolor: "background.paper",
        border: `1px solid ${theme.palette.divider}`,
        boxShadow: isDark ? "0 18px 60px rgba(0,0,0,0.55)" : "0 16px 46px rgba(0,0,0,0.12)",
        transform: "translateZ(0)",
        transition: "transform .25s ease",
        "&:hover": { transform: "translateY(-6px)" },
        position: "relative",
        outline: "none",
      }}
    >
      {/* ✅ Discount Badge */}
      {discount > 0 && (
        <Box
          sx={{
            position: "absolute",
            top: 10,
            left: isAr ? "auto" : 10,
            right: isAr ? 10 : "auto",
            zIndex: 2,
            px: 1,
            py: 0.5,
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

      <Box
        component="img"
        src={img}
        alt={p?.title || "product"}
        loading="lazy"
        sx={{
          width: "100%",
          height: 340,
          objectFit: "cover",
          display: "block",
          filter: isDark ? "contrast(1.04) saturate(1.1)" : "none",
        }}
      />

      <Box sx={{ p: 1.6 }}>
        <Typography sx={{ fontWeight: 950 }} fontSize={14} noWrap title={p?.title}>
          {p?.title}
        </Typography>

        <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: "wrap" }}>
          <Chip size="small" label={p?.type} variant="outlined" />
          <Chip size="small" label={stock.text} color={stock.color} />
          {Number(p?.sold || 0) > 0 && (
            <Chip size="small" label={`${t("sold")}: ${p.sold}`} />
          )}
        </Stack>

        <Typography sx={{ fontWeight: 900, mt: 1 }} color="primary" fontSize={13}>
          {finalPrice} {t("currency")}
          {p?.priceAfterDiscount ? (
            <Typography
              component="span"
              sx={{ ml: 1, opacity: 0.6, textDecoration: "line-through" }}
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

function SliderSkeleton() {
  return (
    <Stack direction="row" spacing={2} sx={{ overflowX: "auto", py: 2 }}>
      {Array.from({ length: 4 }).map((_, i) => (
        <Box key={i} sx={{ width: 270, flex: "0 0 auto" }}>
          <Skeleton variant="rounded" height={340} />
          <Skeleton sx={{ mt: 1 }} height={22} />
          <Skeleton width="60%" height={18} />
        </Box>
      ))}
    </Stack>
  );
}
