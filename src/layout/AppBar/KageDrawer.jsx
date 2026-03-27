// ✅ KageDrawer.jsx (PATCH) - make search actually navigate to ProductsPage on Enter / button
import React, { useEffect } from "react";
import {
  Box,
  Drawer,
  IconButton,
  Typography,
  TextField,
  InputAdornment,
  Divider,
  Avatar,
  Stack,
  Button,
  List,
  ListItemButton,
  ListItemText,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import LoginIcon from "@mui/icons-material/Login";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";
import CircularProgress from "@mui/material/CircularProgress";
import { iconBtn } from "./style";
import { logout } from "../../features/auth/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../../features/categories/catAction";

export default function KageDrawer({
  open,
  onClose,
  anchorSide,
  theme,
  t,
  q,
  setQ,
  navItems,
  handleNav,
  user,
  openLogin,
  openRegister,
  // ✅ new
  onSubmitSearch,
}) {
  const dispatch = useDispatch();

  const logoutAuth = () => dispatch(logout());

  const { items, loading } = useSelector((s) => s.cat);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <Drawer
      key={anchorSide}
      anchor={anchorSide}
      open={open}
      onClose={onClose}
      PaperProps={{ sx: { width: 340, bgcolor: "transparent", boxShadow: "none" } }}
    >
      <Box
        sx={{
          height: "100%",
          bgcolor: theme.palette.mode === "dark" ? "rgba(10,12,16,0.62)" : "rgba(255,255,255,0.75)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          borderLeft: anchorSide === "right" ? "1px solid rgba(255,255,255,0.10)" : "none",
          borderRight: anchorSide === "left" ? "1px solid rgba(255,255,255,0.10)" : "none",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <Box sx={{ px: 2, pt: 2, pb: 1.5, display: "flex", alignItems: "center", gap: 1 }}>
          <Typography sx={{ fontWeight: 1000, letterSpacing: 1.1, flex: 1 }}>{t("menu")}</Typography>
          <IconButton onClick={onClose} sx={iconBtn(theme)} aria-label="close">
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        {/* ✅ Search */}
        <Box sx={{ px: 2, pb: 2 }}>
          <TextField
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => (e.key === "Enter" ? onSubmitSearch?.() : null)}
            placeholder={t("search_placeholder")}
            size="small"
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => onSubmitSearch?.()} size="small" aria-label="search">
                    <SearchIcon fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 4,
                bgcolor: theme.palette.mode === "dark" ? "rgba(0,0,0,0.22)" : "rgba(255,255,255,0.65)",
                border: "1px solid rgba(255,255,255,0.10)",
                backdropFilter: "blur(10px)",
              },
              "& fieldset": { border: "none" },
            }}
          />
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />

        {/* Nav */}
        <List sx={{ px: 1 }}>
          {navItems.map((item) => (
            <ListItemButton
              key={item.key}
              onClick={() => handleNav(item.path)}
              sx={{ mx: 1, borderRadius: 4, "&:hover": { bgcolor: "rgba(255,255,255,0.06)" } }}
            >
              <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 950 }} />
            </ListItemButton>
          ))}
        </List>

        {/* Categories */}
        <Box sx={{ px: 2, pb: 1 }}>
          <Accordion
            disableGutters
            elevation={0}
            sx={{
              bgcolor: "transparent",
              borderRadius: 4,
              border: "1px solid rgba(255,255,255,0.10)",
              overflow: "hidden",
              "&:before": { display: "none" },
            }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography sx={{ fontWeight: 1000 }}>{t("categories")}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", gap: 1 }}>
                {!loading ? (
                  items.map((c) => (
                    <Chip
                      key={c._id || c.name}
                      label={c.name}
                      clickable
                      onClick={() => handleNav(`/shop?cat=${c.slug || c._id}`)}
                      sx={{
                        fontWeight: 950,
                        borderRadius: 3,
                        border: "1px solid rgba(255,255,255,0.14)",
                        bgcolor: "rgba(255,255,255,0.03)",
                      }}
                      variant="outlined"
                    />
                  ))
                ) : (
                  <Box sx={{ display: "flex" }}>
                    <CircularProgress />
                  </Box>
                )}
              </Stack>
            </AccordionDetails>
          </Accordion>
        </Box>

        {/* USER / PROFILE – BOTTOM */}
        <Box sx={{ mt: "auto", px: 2, pb: 2 }}>
          <Divider sx={{ mb: 1.6, borderColor: "rgba(255,255,255,0.08)" }} />

          <Box
            sx={{
              borderRadius: 2,
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.10)",
              bgcolor: theme.palette.mode === "dark" ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.60)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
            }}
          >
            <Box sx={{ p: 1.6, display: "flex", alignItems: "center", gap: 1.2 }}>
              <Avatar
                sx={{
                  width: 46,
                  height: 46,
                  border: "1px solid rgba(255,255,255,0.14)",
                  bgcolor: "rgba(255,107,0,0.18)",
                  color: "text.primary",
                  fontWeight: 1000,
                }}
              >
                {user?.name?.[0]?.toUpperCase?.() || "G"}
              </Avatar>

              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography sx={{ fontWeight: 1100 }} noWrap>
                  {user?.name || t("guest")}
                </Typography>
                <Typography sx={{ color: "text.secondary", fontSize: 12.5 }} noWrap>
                  {user?.email || t("guest_hint")}
                </Typography>
              </Box>
            </Box>

            <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />

            <Box sx={{ p: 1.4 }}>
              {!user ? (
                <Stack spacing={1}>
                  <Button fullWidth variant="contained" startIcon={<LoginIcon />} onClick={openLogin} sx={{ borderRadius: 4, fontWeight: 1100, py: 1.1 }}>
                    {t("login")}
                  </Button>
                  <Button fullWidth variant="outlined" color="inherit" onClick={openRegister} sx={{ borderRadius: 4, fontWeight: 1000, py: 1.05 }}>
                    {t("signup")}
                  </Button>
                </Stack>
              ) : (
                <Stack spacing={1}>
                  <Button fullWidth variant="contained" startIcon={<AccountCircleIcon />} onClick={() => handleNav("/profile")} sx={{ borderRadius: 4, fontWeight: 1100, py: 1.1 }}>
                    {t("profile")}
                  </Button>
                  <Button fullWidth variant="outlined" color="inherit" startIcon={<ReceiptLongIcon />} onClick={() => handleNav("/orders")} sx={{ borderRadius: 4, fontWeight: 1000, py: 1.05 }}>
                    {t("orders")}
                  </Button>
                  <Button fullWidth variant="text" startIcon={<LogoutIcon />} onClick={logoutAuth} sx={{ borderRadius: 4, fontWeight: 1000 }}>
                    {t("logout")}
                  </Button>
                </Stack>
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </Drawer>
  );
}
