// src/components/DealsSection.jsx
import React, { useEffect, useMemo } from "react";
import {
  Box,
  Container,
  Typography,
  useTheme,
  Stack,
  Skeleton,
  Chip,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";

 
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { fetchDealsProducts } from "../../features/products/productsActions";

export default function DealsSection() {
  const theme = useTheme();
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();

  const isAr = i18n.language?.startsWith("ar");
  const dir = isAr ? "rtl" : "ltr";
  const isDark = theme.palette.mode === "dark";

  const { deals, dealsLoading, dealsError } = useSelector((s) => s.products);

  useEffect(() => {
    dispatch(fetchDealsProducts({ limit: 10 }));
  }, [dispatch]);

  const items = useMemo(() => deals || [], [deals]);

  return (
    <Box sx={{ py: { xs: 4, md: 6 } }} dir={dir}>
      
        <Typography sx={{ fontWeight: 1000, letterSpacing: 0.5, mb: 2 }} variant="h5">
          {t("deals")}
        </Typography>

        <Box
          sx={{
            borderRadius: 4,
            p: { xs: 1.5, md: 2.5 },
            bgcolor: isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)",
            border: `1px solid ${theme.palette.divider}`,
          }}
        >
          {dealsLoading ? (
            <DealsSkeleton />
          ) : dealsError ? (
            <Typography color="error" sx={{ py: 2 }}>
              {String(dealsError)}
            </Typography>
          ) : items.length === 0 ? (
            <Typography sx={{ py: 2, opacity: 0.8 }}>
              {t("noDeals")}
            </Typography>
          ) : (
            <Swiper
              modules={[Pagination, Navigation]}
              slidesPerView="auto"
              spaceBetween={14}
              navigation
              pagination={{ clickable: true }}
              dir={dir}
              key={dir}
              style={{ padding: "10px 0 40px" }}
            >
              {items.map((p) => (
                <SwiperSlide key={p._id} style={{ width: 230, maxWidth: "78vw" }}>
                  <DealCard p={p} />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </Box>
  
    </Box>
  );
}

function getProductImage(p) {
  return p?.images?.[0]?.url || "https://picsum.photos/seed/deal/700/900";
}

 

function DealCard({ p }) {
  const theme = useTheme();
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const isAr = i18n.language?.startsWith("ar");
  const isDark = theme.palette.mode === "dark";
  const img = getProductImage(p);
 const discount = Number(p?.discountPercent || 0);
  const finalPrice = p?.priceAfterDiscount ?? p?.price;

  return (
    <Box
      role="button"
      tabIndex={0}
      onClick={() => navigate(`/products/${p._id}`)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") navigate(`/products/${p._id}`);
      }}
      sx={{
        cursor: "pointer",
        borderRadius: 2.5,
        overflow: "hidden",
        bgcolor: "background.paper",
        border: `1px solid ${theme.palette.divider}`,
        boxShadow: isDark ? "0 14px 50px rgba(0,0,0,0.5)" : "0 14px 40px rgba(0,0,0,0.12)",
        transition: "transform .25s ease",
        "&:hover": { transform: "translateY(-6px)" },
        position: "relative",
      }}
    >
      {/* Discount badge */}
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
            fontWeight: 950,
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
        alt={p?.title || "deal"}
        loading="lazy"
        sx={{ width: "100%", height: 260, objectFit: "cover", display: "block" }}
      />

      <Box sx={{ p: 1.2 }}>
        <Typography sx={{ fontWeight: 950 }} fontSize={13} noWrap title={p?.title}>
          {p?.title}
        </Typography>

        <Stack direction="row" spacing={1} sx={{ mt: 1, alignItems: "center" }}>
          <Typography sx={{ fontWeight: 950 }} color="primary" fontSize={13}>
            {finalPrice} {t("currency")}
          </Typography>

          {p?.priceAfterDiscount ? (
            <Typography sx={{ opacity: 0.6, textDecoration: "line-through" }} fontSize={12}>
              {p.price} {t("currency")}
            </Typography>
          ) : null}

          {discount > 0 && <Chip size="small" label={t("deal")} />}
        </Stack>
      </Box>
    </Box>
  );
}

function DealsSkeleton() {
  return (
    <Stack direction="row" spacing={2} sx={{ overflowX: "auto", py: 1 }}>
      {Array.from({ length: 4 }).map((_, i) => (
        <Box key={i} sx={{ width: 230, flex: "0 0 auto" }}>
          <Skeleton variant="rounded" height={260} />
          <Skeleton sx={{ mt: 1 }} height={20} />
          <Skeleton width="70%" height={16} />
        </Box>
      ))}
    </Stack>
  );
}
