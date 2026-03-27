// src/components/CoverflowDemo.jsx
import React, { useMemo } from "react";
import { Box, Container, Typography, useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function CoverflowDemo() {
    const theme = useTheme();
    const { i18n } = useTranslation();
    const isAr = i18n.language?.startsWith("ar");
    const dir = isAr ? "rtl" : "ltr";
    const isDark = theme.palette.mode === "dark";

    // ✅ Fake products + Fake images (placeholder)
    const products = useMemo(
        () => [
            {
                _id: "1",
                title: "Attack on Titan Hoodie",
                price: 799,
                img: "https://picsum.photos/seed/aot/700/900",
            },
            {
                _id: "2",
                title: "Naruto Oversized Tee",
                price: 399,
                img: "https://picsum.photos/seed/naruto/700/900",
            },
            {
                _id: "3",
                title: "One Piece Sweatshirt",
                price: 649,
                img: "https://picsum.photos/seed/onepiece/700/900",
            },
            {
                _id: "4",
                title: "Jujutsu Kaisen Hoodie",
                price: 849,
                img: "https://picsum.photos/seed/jjk/700/900",
            },
            {
                _id: "5",
                title: "Demon Slayer Tee",
                price: 429,
                img: "https://picsum.photos/seed/demonslayer/700/900",
            },
            {
                _id: "6",
                title: "Bleach Winter Hoodie",
                price: 899,
                img: "https://picsum.photos/seed/bleach/700/900",
            },
        ],
        []
    );

    return (
        <Box sx={{ py: { xs: 4, md: 6 } }} dir={dir}>
            <Container maxWidth="lg">
                <Typography sx={{ fontWeight: 1000, letterSpacing: 0.5, mb: 2 }} variant="h5">
                    Coverflow Products
                </Typography>

                <Box
                    sx={{
                        borderRadius: 4,
                        p: { xs: 1.5, md: 2.5 },
                        bgcolor: isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)",
                        border: `1px solid ${theme.palette.divider}`,
                    }}
                >
                    <Swiper
                        modules={[EffectCoverflow, Pagination, Navigation]}
                        effect="coverflow"
                        grabCursor
                        centeredSlides
                        slidesPerView="auto"
                        dir={dir} // ✅ RTL/LTR

                        pagination={{ clickable: true }}
                        navigation
                        style={{ padding: "32px 0 46px" }}

                        key={dir}

                        initialSlide={2}        // 👈 أهم سطر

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
                                <ProductFakeCard p={p} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </Box>
            </Container>
        </Box>
    );
}

function ProductFakeCard({ p }) {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    return (
        <Box
            sx={{
                borderRadius: 2,
                overflow: "hidden",
                bgcolor: "background.paper",
                border: `1px solid ${theme.palette.divider}`,
                boxShadow: isDark ? "0 18px 60px rgba(0,0,0,0.55)" : "0 16px 46px rgba(0,0,0,0.12)",
                transform: "translateZ(0)",
                transition: "transform .25s ease",
                "&:hover": { transform: "translateY(-6px)" },
            }}
        >
            <Box
                component="img"
                src={p.img}
                alt={p.title}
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
                <Typography sx={{ fontWeight: 950 }} fontSize={14} noWrap title={p.title}>
                    {p.title}
                </Typography>

                <Typography sx={{ fontWeight: 900, mt: 0.4 }} color="primary" fontSize={13}>
                    {p.price} EGP
                </Typography>

                <Box
                    sx={{
                        mt: 1.1,
                        height: 8,
                        borderRadius: 99,
                        bgcolor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)",
                        overflow: "hidden",
                    }}
                >
                    <Box
                        sx={{
                            height: "100%",
                            width: `${(p.price % 100) + 40}%`,
                            borderRadius: 99,
                            bgcolor: "rgba(255,107,0,0.75)",
                        }}
                    />
                </Box>
            </Box>
        </Box>
    );
}
