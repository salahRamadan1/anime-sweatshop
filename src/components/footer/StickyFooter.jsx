// src/components/StickyFooter.jsx
import React from "react";
import {
  Box,
  Container,
  Typography,
  Stack,
  IconButton,
  Button,
  Divider,
  Chip,
  useTheme,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import ReplayIcon from "@mui/icons-material/Replay";
import PaymentsIcon from "@mui/icons-material/Payments";

export default function StickyFooter() {
  const theme = useTheme();
  const { t, i18n } = useTranslation();
  const isAr = i18n.language?.startsWith("ar");
  const dir = isAr ? "rtl" : "ltr";
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      component="footer"
      dir={dir}
      sx={{
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1200,
        borderTop: `1px solid ${theme.palette.divider}`,
        backdropFilter: "blur(10px)",
        bgcolor: isDark ? "rgba(12,12,14,0.82)" : "rgba(255,255,255,0.86)",
      }}
    >
      {/* top glow */}
      <Box
        sx={{
          height: 2,
          background:
            "linear-gradient(90deg, rgba(255,107,0,0) 0%, rgba(255,107,0,0.8) 35%, rgba(255,107,0,0.8) 65%, rgba(255,107,0,0) 100%)",
        }}
      />

      <Container maxWidth="lg">
        <Box sx={{ py: { xs: 1.4, md: 1.6 } }}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={1.2}
            alignItems={{ xs: "stretch", md: "center" }}
            justifyContent="space-between"
          >
            {/* Brand */}
            <Box sx={{ minWidth: 220 }}>
              <Typography sx={{ fontWeight: 1000, letterSpacing: 0.3 }} variant="subtitle1">
                Otaku Store
              </Typography>
              <Typography sx={{ opacity: 0.85 }} variant="caption">
                {t("footerTagline")}
              </Typography>
            </Box>

            {/* Trust chips */}
            <Stack
              direction="row"
              spacing={1}
              useFlexGap
              flexWrap="wrap"
              sx={{ alignItems: "center" }}
            >
              <Chip icon={<PaymentsIcon />} label={t("footerCOD")} variant="outlined" />
              <Chip icon={<LocalShippingIcon />} label={t("footerShipping")} variant="outlined" />
              <Chip icon={<ReplayIcon />} label={t("footerReturn")} variant="outlined" />
            </Stack>

            {/* CTA + socials */}
            <Stack direction="row" spacing={1} sx={{ alignItems: "center", justifyContent: { xs: "space-between", md: "flex-end" } }}>
              <Button
                variant="contained"
                startIcon={<WhatsAppIcon />}
                sx={{
                  fontWeight: 900,
                  borderRadius: 999,
                  px: 2,
                  textTransform: "none",
                }}
                onClick={() => window.open("https://wa.me/201000000000", "_blank")}
              >
                {t("footerWhatsApp")}
              </Button>

              <IconButton aria-label="instagram" onClick={() => window.open("https://instagram.com", "_blank")}>
                <InstagramIcon />
              </IconButton>
              <IconButton aria-label="facebook" onClick={() => window.open("https://facebook.com", "_blank")}>
                <FacebookIcon />
              </IconButton>
            </Stack>
          </Stack>

          <Divider sx={{ my: 1.2, opacity: 0.7 }} />

          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={1}
            alignItems={{ xs: "flex-start", md: "center" }}
            justifyContent="space-between"
          >
            {/* quick links */}
            <Stack direction="row" spacing={1.2} sx={{ flexWrap: "wrap" }}>
              <FooterLink text={t("footerLinkHome")} onClick={() => scrollToTop()} />
              <FooterLink text={t("footerLinkBest")} onClick={() => scrollToId("best-sellers")} />
              <FooterLink text={t("footerLinkDeals")} onClick={() => scrollToId("deals")} />
              <FooterLink text={t("footerLinkAll")} onClick={() => scrollToId("all-products")} />
            </Stack>

            <Typography variant="caption" sx={{ opacity: 0.75 }}>
              © {new Date().getFullYear()} Otaku Store — {t("footerRights")}
            </Typography>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

function FooterLink({ text, onClick }) {
  return (
    <Button
      onClick={onClick}
      variant="text"
      size="small"
      sx={{
        textTransform: "none",
        fontWeight: 800,
        borderRadius: 999,
      }}
    >
      {text}
    </Button>
  );
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}
