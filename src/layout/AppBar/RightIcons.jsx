import React from "react";
import { IconButton, Stack, Tooltip, Badge } from "@mui/material";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import LanguageIcon from "@mui/icons-material/Language";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { iconBtn } from "./style";
import WishlistNavIcon from "../../components/wishList/WishlistNavIcon";
import { useSelector } from "react-redux";
import { selectCartCount } from "../../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";

export default function RightIcons({
  theme,
  t,
  onToggleLang,
  onToggleTheme,
  onGoCart,
}) {
  const user = useSelector((state) => state.auth.user);
  const cartCount = useSelector(selectCartCount);
  const navigate = useNavigate();
  const badgeSx = {
    "& .MuiBadge-badge": {
      fontWeight: 1000,
      minWidth: 18,
      height: 18,
      fontSize: 11,
      border: `2px solid ${theme.palette.mode === "dark"
          ? "rgba(10,12,16,0.95)"
          : "#fff"
        }`,
    },
  };

  return (
    <Stack
      direction="row"
      alignItems="center"
      sx={{ gap: { xs: 0.6, sm: 0.9 }, flexShrink: 0 }}
    >
      {user && (
        <>
          <WishlistNavIcon />

          <Tooltip title={t("cart")} arrow>
            <IconButton
         
              sx={iconBtn(theme)}
              aria-label="cart"
              onClick={() => navigate("/cart")}
            >
              <Badge
                badgeContent={cartCount > 9 ? "9+" : cartCount}
                color="primary"
                overlap="circular"
                invisible={!cartCount}
                sx={badgeSx}
              >
                <ShoppingBagOutlinedIcon
                  sx={{ fontSize: { xs: 18, sm: 20 } }}
                />
              </Badge>
            </IconButton>
          </Tooltip>
        </>
      )}

      <Tooltip title={t("toggle_lang")} arrow>
        <IconButton
          onClick={onToggleLang}
          sx={iconBtn(theme)}
          aria-label="toggle language"
        >
          <LanguageIcon fontSize="small" />
        </IconButton>
      </Tooltip>

      <Tooltip title={t("toggle_theme")} arrow>
        <IconButton
          onClick={onToggleTheme}
          sx={iconBtn(theme)}
          aria-label="toggle theme"
        >
          {theme.palette.mode === "dark" ? (
            <LightModeIcon fontSize="small" />
          ) : (
            <DarkModeIcon fontSize="small" />
          )}
        </IconButton>
      </Tooltip>
    </Stack>
  );
}
