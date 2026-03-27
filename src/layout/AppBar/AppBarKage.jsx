// ✅ AppBarKage.jsx (REWRITE) - add Desktop Search + connect Drawer search => /products?keyword=...
import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  IconButton,
  Stack,
  Typography,
  Button,
  Tooltip,
  TextField,
  InputAdornment,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { useTranslation } from "react-i18next";
import MenuIcon from "@mui/icons-material/Menu";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Avatar from "@mui/material/Avatar";
import ListItemIcon from "@mui/material/ListItemIcon";
import useMediaQuery from "@mui/material/useMediaQuery";

import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import SearchIcon from "@mui/icons-material/Search";

import RightIcons from "./RightIcons";
import KageDrawer from "./KageDrawer";
import { barShell, iconBtn } from "./style";
import AuthModal from "../../components/auth/AuthModal";
import { useDispatch, useSelector } from "react-redux";
import { clearAuthError, logout } from "../../features/auth/authSlice";
import CartDrawer from "../../components/cart/CartDrawer";

export default function AppBarKage({
  cartCount = 0,
  wishCount = 0,
  onToggleTheme = () => {},
  onToggleLang = () => {},
  onNavigate = () => {},
}) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const token = useSelector((state) => state.auth.token);
 const [cartOpen, setCartOpen] = useState(false);
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  const { t, i18n } = useTranslation();

  const isRTL = (i18n.language || "en").toLowerCase().startsWith("ar");
  const anchorSide = isRTL ? "right" : "left";
  const menuSide = isRTL ? "left" : "right";

  const [anchorEl, setAnchorEl] = useState(null);
  const openMenu = Boolean(anchorEl);

  const [authOpen, setAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState(0);

  const [openDrawer, setOpenDrawer] = useState(false);

  // ✅ search state (desktop)
  const [navQ, setNavQ] = useState("");
  // ✅ drawer search state
  const [drawerQ, setDrawerQ] = useState("");

  const openLogin = () => {
    setAuthTab(0);
    setAuthOpen(true);
  };
  const openRegister = () => {
    setAuthTab(1);
    setAuthOpen(true);
  };

  useEffect(() => {
    if (token) setAuthOpen(false);
  }, [token]);

  const closeAuthDailog = () => {
    dispatch(clearAuthError());
    setAuthOpen(false);
  };

  const handleOpenMenu = (e) => setAnchorEl(e.currentTarget);
  const handleCloseMenu = () => setAnchorEl(null);

  const navItems = useMemo(
    () => [
      { key: "home", label: t("home"), path: "/" },
      { key: "shop", label: t("shop"), path: "/shop" },
      { key: "elements", label: "Elements", path: "/elements" },
      { key: "pairs", label: "Pairs", path: "/pairs" },
      { key: "reviews", label: "Reviews", path: "/reviews" },
    ],
    [t]
  );

  const categories = useMemo(
    () => [
      { label: "Hoodies", path: "/shop?cat=hoodies" },
      { label: "Sweatshirts", path: "/shop?cat=sweatshirts" },
      { label: "T-Shirts", path: "/shop?cat=tshirts" },
      { label: "Oversized", path: "/shop?cat=oversized" },
    ],
    []
  );

  const handleNav = (path) => {
    onNavigate(path);
    setOpenDrawer(false);
    handleCloseMenu();
  };

  const logoutAuth = () => dispatch(logout());

  // ✅ unify search navigation
  const goProductsSearch = (raw) => {
    const keyword = (raw || "").trim();
    if (!keyword) {
      handleNav("/products");
      return;
    }
    handleNav(`/products?keyword=${encodeURIComponent(keyword)}`);
  };

  const onSubmitNavSearch = () => goProductsSearch(navQ);
  const onSubmitDrawerSearch = () => goProductsSearch(drawerQ);

  return (
    <>
      <Box sx={{ position: "sticky", top: 14, zIndex: 1200, px: { xs: 1.2, sm: 2 }, py: 2 }}>
        <Box sx={barShell(theme)}>
          {/* Left */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box sx={{ display: { xs: "block", md: "none" } }}>
              <IconButton onClick={() => setOpenDrawer(true)} sx={iconBtn(theme)} aria-label="open menu">
                <MenuIcon fontSize="small" />
              </IconButton>
            </Box>

            <Box
              onClick={() => handleNav("/")}
              sx={{ display: "flex", alignItems: "center", gap: 1, cursor: "pointer", userSelect: "none" }}
            >
              <Box
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.14)",
                  background:
                    theme.palette.mode === "dark"
                      ? "radial-gradient(circle at 30% 30%, rgba(255,107,0,0.35), rgba(0,209,255,0.18) 55%, rgba(0,0,0,0.10))"
                      : "radial-gradient(circle at 30% 30%, rgba(255,107,0,0.25), rgba(0,119,255,0.12) 55%, rgba(255,255,255,0.30))",
                }}
              />
              <Typography sx={{ fontWeight: 1000, letterSpacing: 1.2 }}>KAGE</Typography>
            </Box>
          </Box>

          <Box sx={{ flex: 1 }} />

          {/* Center nav desktop */}
          <Stack direction="row" spacing={0.6} sx={{ display: { xs: "none", md: "flex" }, alignItems: "center" }}>
            {navItems.map((item) => (
              <Button
                key={item.key}
                onClick={() => handleNav(item.path)}
                sx={{
                  color: "text.primary",
                  fontWeight: 800,
                  fontSize: 13,
                  px: 1.4,
                  borderRadius: 3,
                  opacity: item.key === "home" ? 1 : 0.8,
                  "&:hover": {
                    opacity: 1,
                    backgroundColor: theme.palette.mode === "dark" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.04)",
                  },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Stack>

          <Box sx={{ flex: 1 }} />

          {/* ✅ Desktop Search (NEW) */}
          {isDesktop && (
            <Box sx={{ width: 320, maxWidth: "34vw", mx: 1 }}>
              <TextField
                value={navQ}
                onChange={(e) => setNavQ(e.target.value)}
                onKeyDown={(e) => (e.key === "Enter" ? onSubmitNavSearch() : null)}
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
                      <IconButton
                        onClick={onSubmitNavSearch}
                        edge="end"
                        size="small"
                        aria-label="search"
                        sx={{ mr: -0.5 }}
                      >
                        <SearchIcon fontSize="small" />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 999,
                    bgcolor: theme.palette.mode === "dark" ? "rgba(0,0,0,0.18)" : "rgba(255,255,255,0.65)",
                    border: `1px solid ${theme.palette.divider}`,
                    backdropFilter: "blur(10px)",
                  },
                  "& fieldset": { border: "none" },
                }}
              />
            </Box>
          )}

          {/* Right Icons */}
          <RightIcons
            theme={theme}
            t={t}
            cartCount={cartCount}
            wishCount={wishCount}
            onToggleLang={onToggleLang}
            onToggleTheme={onToggleTheme}
            onGoCart={() => handleNav("/cart")}
            onGoWishlist={() => handleNav("/wishlist")}
          />
    <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
      />
          {isDesktop && (
            <>
              <Box sx={{ mx: 0.6 }} />
              <Tooltip title={user ? t("profile") : t("login")} arrow>
                <IconButton
                  onClick={(e) => (user ? handleOpenMenu(e) : openLogin())}
                  sx={{ ...iconBtn(theme), width: { xs: 32, sm: 36, md: 40 }, height: { xs: 32, sm: 36, md: 40 } }}
                  aria-label="account"
                >
                  {user ? (
                    <Avatar
                      sx={{
                        width: 28,
                        height: 28,
                        bgcolor: theme.palette.mode === "dark" ? "rgba(255,107,0,0.18)" : "rgba(255,107,0,0.12)",
                        border: `1px solid ${theme.palette.divider}`,
                        color: "text.primary",
                        fontWeight: 1000,
                        fontSize: 13,
                      }}
                    >
                      {user?.name?.[0]?.toUpperCase?.() || "U"}
                    </Avatar>
                  ) : (
                    <PersonOutlineIcon fontSize="small" />
                  )}
                </IconButton>
              </Tooltip>

              <Menu
                anchorEl={anchorEl}
                open={openMenu}
                onClose={handleCloseMenu}
                anchorOrigin={{ vertical: "bottom", horizontal: menuSide }}
                transformOrigin={{ vertical: "top", horizontal: menuSide }}
                PaperProps={{
                  sx: {
                    mt: 1,
                    borderRadius: 1,
                    minWidth: 230,
                    bgcolor: theme.palette.background.paper,
                    color: theme.palette.text.primary,
                    border: `1px solid ${theme.palette.divider}`,
                    backdropFilter: theme.palette.mode === "dark" ? "blur(16px)" : "none",
                    WebkitBackdropFilter: theme.palette.mode === "dark" ? "blur(16px)" : "none",
                    boxShadow:
                      theme.palette.mode === "dark" ? "0 18px 60px rgba(0,0,0,0.55)" : "0 14px 40px rgba(0,0,0,0.12)",
                    overflow: "hidden",
                  },
                }}
              >
                <MenuItem onClick={() => handleNav("/profile")} sx={{ fontWeight: 900, gap: 1 }}>
                  <ListItemIcon>
                    <AccountCircleIcon fontSize="small" />
                  </ListItemIcon>
                  {t("profile")}
                </MenuItem>

                <MenuItem onClick={() => handleNav("/orders")}>
                  <ListItemIcon>
                    <ReceiptLongIcon fontSize="small" />
                  </ListItemIcon>
                  {t("orders")}
                </MenuItem>

                <MenuItem
                  onClick={() => {
                    handleCloseMenu();
                    logoutAuth();
                  }}
                >
                  <ListItemIcon>
                    <LogoutIcon fontSize="small" />
                  </ListItemIcon>
                  {t("logout")}
                </MenuItem>
              </Menu>
            </>
          )}
        </Box>
      </Box>

      <AuthModal open={authOpen} onClose={closeAuthDailog} initialTab={authTab} />

      <KageDrawer
        open={openDrawer}
        onClose={() => setOpenDrawer(false)}
        anchorSide={anchorSide}
        theme={theme}
        t={t}
        q={drawerQ}
        setQ={setDrawerQ}
        navItems={navItems}
        categories={categories}
        handleNav={handleNav}
        user={user}
        openLogin={openLogin}
        openRegister={openRegister}
        // ✅ new
        onSubmitSearch={onSubmitDrawerSearch}
      />
    </>
    
  );
}
