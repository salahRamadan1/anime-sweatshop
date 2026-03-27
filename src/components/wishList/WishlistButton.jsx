// src/components/wishList/WishlistButton.jsx
import React from "react";
import { IconButton, Tooltip, CircularProgress } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { addToWishlist, removeFromWishlist } from "../../features/wishList/wishList.Actions";
import { useTranslation } from "react-i18next";

export default function WishlistButton({ productId }) {
    const dispatch = useDispatch();
    const pid = String(productId);

    const isLoading = useSelector((s) => !!s.wishlist.loadingById[pid]);
    const isInWishlist = useSelector((s) => s.wishlist.ids.includes(pid));
  const { t } = useTranslation();
const handleClick = (e) => {
  e.stopPropagation();

  const action = isInWishlist ? removeFromWishlist(pid) : addToWishlist(pid);

  dispatch(action)
    .unwrap()
    .then((res) => {
      if (res.message === "added") {
        toast.success(t("wishlist.toastAdded"));
      } else if (res.message === "already_in_wishlist") {
        toast(t("wishlist.toastAlready"), { icon: "ℹ️" });
      } else if (res.message === "removed") {
        toast.success(t("wishlist.toastRemoved"), { icon: "✅" });
      } else {
        toast.success(t("wishlist.toastDone"));
      }
    })
    .catch((err) => {
      toast.error(
        typeof err === "string" ? err : t("wishlist.toastError")
      );
    });
};


    return (
        <Tooltip title={isInWishlist ? "In wishlist" : "Add to wishlist"}>
            <span>
                <IconButton
                    onClick={handleClick}
                    disabled={isLoading}
                    aria-label="wishlist"
                    sx={{
                        // ✅ أقوى في الدارك، ولسه ناعم في اللايت
                        bgcolor: (theme) =>
                            theme.palette.mode === "dark"
                                ? "rgba(20,20,20,0.78)"
                                : "rgba(255,255,255,0.92)",

                        border: "1px solid",
                        borderColor: (theme) =>
                            theme.palette.mode === "dark"
                                ? "rgba(255,255,255,0.22)"
                                : "rgba(0,0,0,0.10)",

                        boxShadow: (theme) =>
                            theme.palette.mode === "dark"
                                ? "0 12px 28px rgba(0,0,0,0.65)"
                                : "0 10px 25px rgba(0,0,0,0.12)",

                        backdropFilter: "blur(10px)",
                        WebkitBackdropFilter: "blur(10px)",

                        transition: "transform .15s ease, box-shadow .15s ease, background-color .15s ease",

                        "&:hover": {
                            transform: "scale(1.1)",
                            bgcolor: (theme) =>
                                theme.palette.mode === "dark"
                                    ? "rgba(35,35,35,0.9)"
                                    : "rgba(255,255,255,0.98)",
                            boxShadow: (theme) =>
                                theme.palette.mode === "dark"
                                    ? "0 16px 38px rgba(0,0,0,0.78)"
                                    : "0 14px 35px rgba(0,0,0,0.16)",
                        },

                        "&:active": {
                            transform: "scale(0.96)",
                        },
                    }}
                >
                    {isLoading ? (
                        <CircularProgress size={18} />
                    ) : isInWishlist ? (
                        <FavoriteIcon color="error" fontSize="small" />
                    ) : (
                        // ✅ خلي الـ outline يبان أكتر في الدارك
                        <FavoriteBorderIcon
                            fontSize="small"
                            sx={{
                                color: (theme) =>
                                    theme.palette.mode === "dark" ? "rgba(255,255,255,0.9)" : "inherit",
                            }}
                        />
                    )}
                </IconButton>
            </span>
        </Tooltip>
    );
}
