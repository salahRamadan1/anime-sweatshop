import React from "react";
import {
    Box,
    Button,
    Chip,
    Container,
    Stack,
    Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { useTranslation } from "react-i18next";

import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import ReplayOutlinedIcon from "@mui/icons-material/ReplayOutlined";

export default function HeroAnimeHeader({
    image,               // ✅ background image url
    onShop = () => { },
    onViewDrop = () => { },
    align = "auto",       // "auto" | "center"
    tags = ["oversized", "limited", "premium"]

}) {
    const theme = useTheme();
    const { t, i18n } = useTranslation();

    const dir = document?.documentElement?.dir || i18n.dir() || "ltr";
    const isRTL = dir === "rtl";
    const isDark = theme.palette.mode === "dark";

    const textAlign = align === "center" ? "center" : isRTL ? "right" : "left";
    const justify = textAlign === "center" ? "center" : isRTL ? "flex-end" : "flex-start";

    const trustItems = [
        {
            icon: <LocalShippingOutlinedIcon fontSize="small" />,
            title: t("hero.trust.shipping.title"),
            desc: t("hero.trust.shipping.desc"),
        },
        {
            icon: <PaymentsOutlinedIcon fontSize="small" />,
            title: t("hero.trust.cod.title"),
            desc: t("hero.trust.cod.desc"),
        },
        {
            icon: <ReplayOutlinedIcon fontSize="small" />,
            title: t("hero.trust.returns.title"),
            desc: t("hero.trust.returns.desc"),
        },
    ];

    return (
        <Box
            sx={{
                position: "relative",
                width: "100%",
                minHeight: { xs: 680, md: 760 },
                overflow: "hidden",
                borderBottom: `1px solid ${theme.palette.divider}`,

            }}
        >
            {/* Background */}
            <Box
                sx={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: `url(${image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    transform: "scale(1.03)",
                    filter: isDark ? "saturate(1.1) contrast(1.05)" : "saturate(1.02)",

                }}
            />

            {/* Overlays */}
            <Box
                sx={{
                    position: "absolute",
                    inset: 0,
                    background: isDark
                        ? `
              linear-gradient(${isRTL ? "270deg" : "90deg"},
                rgba(10,12,16,0.94) 0%,
                rgba(10,12,16,0.62) 50%,
                rgba(10,12,16,0.28) 72%,
                rgba(10,12,16,0.86) 100%
              ),
              radial-gradient(900px 420px at 18% 22%, rgba(255,107,0,0.20), transparent 60%),
              radial-gradient(900px 420px at 82% 18%, rgba(0,209,255,0.16), transparent 60%),
              radial-gradient(900px 420px at 70% 90%, rgba(168,85,247,0.12), transparent 62%)
            `
                        : `
              linear-gradient(${isRTL ? "270deg" : "90deg"},
                rgba(255,255,255,0.94) 0%,
                rgba(255,255,255,0.70) 50%,
                rgba(255,255,255,0.34) 72%,
                rgba(255,255,255,0.86) 100%
              )
            `,
                }}
            />

            <Container sx={{ position: "relative", zIndex: 2, py: { xs: 7, md: 10 } }}>
                <Box
                    sx={{
                        maxWidth: 900,
                        ml: textAlign === "left" ? 0 : "auto",
                        mr: textAlign === "right" ? 0 : "auto",
                        textAlign,
                    }}
                >
                    {/* Badges */}
                    <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", justifyContent: justify }}>
                        <Chip
                            label={t("hero.badge")}
                            variant="outlined"
                            sx={{
                                fontWeight: 1100,
                                borderRadius: 3,
                                bgcolor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)",
                                border: `1px solid ${theme.palette.divider}`,
                            }}
                        />
                        {tags.map((tag) => (
                            <Chip
                                key={tag}
                                label={t(`hero.tags.${tag}`)} // ✅ ترجمة ديناميك
                                variant="outlined"
                                sx={{
                                    fontWeight: 900,
                                    borderRadius: 3,
                                    bgcolor: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)",
                                    border: `1px solid ${theme.palette.divider}`,
                                }}
                            />
                        ))}
                    </Stack>

                    {/* Title */}
                    <Typography
                        sx={{
                            mt: 2,
                            fontWeight: 1200,
                            lineHeight: 1.02,
                            letterSpacing: -1,
                            textShadow: isDark ? "0 16px 60px rgba(0,0,0,0.60)" : "none",
                            fontSize: { xs: 40, sm: 52, md: 68 },
                        }}
                    >
                        {t("hero.title")}{" "}
                        <Box component="span" sx={{ color: "primary.main" }}>
                            {t("hero.highlight")}
                        </Box>
                    </Typography>

                    {/* Subtitle */}
                    <Typography
                        sx={{
                            mt: 1.6,
                            color: "text.secondary",
                            fontSize: { xs: 15, md: 17 },
                            maxWidth: 650,
                            ml: textAlign === "right" ? "auto" : 0,
                            mr: textAlign === "left" ? "auto" : 0,
                        }}
                    >
                        {t("hero.subtitle")}
                    </Typography>

                    {/* Buttons */}
                    <Stack
                        direction={{ xs: "column", sm: "row" }}
                        spacing={1.2}
                        sx={{
                            mt: { xs: 24, sm: 26 },
                            justifyContent: justify,
                            alignItems: { xs: "stretch", sm: "center" },
                        }}
                    >
                        <Button
                            variant="contained"
                            size="large"
                            startIcon={<ShoppingBagOutlinedIcon />}
                            onClick={onShop}
                            sx={{
                                borderRadius: 4,
                                fontWeight: 1100,
                                py: 1.2,
                                boxShadow: isDark
                                    ? "0 22px 70px rgba(255,107,0,0.22)"
                                    : "0 14px 40px rgba(0,0,0,0.12)",
                            }}
                        >
                            {t("hero.cta.shop")}
                        </Button>

                        <Button
                            variant="outlined"
                            color="inherit"
                            size="large"
                            startIcon={<VisibilityOutlinedIcon />}
                            onClick={onViewDrop}
                            sx={{
                                borderRadius: 4,
                                fontWeight: 1100,
                                py: 1.2,
                                borderColor: theme.palette.divider,
                                bgcolor: isDark ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.50)",
                                backdropFilter: isDark ? "blur(10px)" : "none",
                            }}
                        >
                            {t("hero.cta.view")}
                        </Button>
                    </Stack>

                    {/* ✅ Trust row */}
                    <Box sx={{ mt: { xs: 4, md: 5 } }}>
                        <Stack
                            direction={{ xs: "column", sm: "row" }}
                            spacing={1.2}
                            sx={{
                                justifyContent: justify,
                                alignItems: "stretch",
                            }}
                        >
                            {trustItems.map((it) => (
                                <Box
                                    key={it.title}
                                    sx={{
                                        flex: 1,
                                        minWidth: { sm: 200 },
                                        borderRadius: 5,
                                        p: 1.6,
                                        border: `1px solid ${theme.palette.divider}`,
                                        bgcolor: isDark ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.65)",
                                        backdropFilter: isDark ? "blur(14px)" : "none",
                                        display: "flex",
                                        gap: 1.2,
                                        alignItems: "flex-start",
                                    }}
                                >
                                    <Box
                                        sx={{
                                            width: 38,
                                            height: 38,
                                            borderRadius: 3,
                                            display: "grid",
                                            placeItems: "center",
                                            bgcolor: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.04)",
                                            border: `1px solid ${theme.palette.divider}`,
                                            flexShrink: 0,
                                        }}
                                    >
                                        {it.icon}
                                    </Box>

                                    <Box sx={{ minWidth: 0 }}>
                                        <Typography sx={{ fontWeight: 1100, fontSize: 14 }} noWrap>
                                            {it.title}
                                        </Typography>
                                        <Typography sx={{ color: "text.secondary", fontSize: 12.5 }} noWrap>
                                            {it.desc}
                                        </Typography>
                                    </Box>
                                </Box>
                            ))}
                        </Stack>
                    </Box>

                    <Typography
                        sx={{
                            mt: 2.2,
                            fontSize: 12.5,
                            color: isDark ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.55)",
                        }}
                    >
                        {t("hero.hint")}
                    </Typography>
                </Box>
            </Container>

            {/* Bottom fade */}
            <Box
                sx={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: 160,
                    background: isDark
                        ? "linear-gradient(180deg, rgba(10,12,16,0) 0%, rgba(10,12,16,0.92) 100%)"
                        : "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.92) 100%)",
                }}
            />
        </Box>
    );
}
