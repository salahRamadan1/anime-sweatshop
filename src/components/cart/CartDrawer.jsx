import React, { useEffect } from "react";
import {
  Drawer,
  Box,
  Stack,
  Typography,
  IconButton,
  Divider,
  Button,
  Avatar,
  CircularProgress,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useDispatch, useSelector } from "react-redux";
import { fetchMyCart, updateCartQty, removeFromCart, clearCart } from "../../features/cart/cartActions";
import { selectCart } from "../../features/cart/cartSlice";
import { useTranslation } from "react-i18next";

export default function CartDrawer({ open, onClose }) {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const cart = useSelector(selectCart);
  const loading = useSelector((s) => s.cart.loading);

  useEffect(() => {
    if (open) dispatch(fetchMyCart());
  }, [open, dispatch]);

  const items = cart?.items || [];

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: { xs: 340, sm: 400 }, p: 2 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Typography sx={{ fontWeight: 900 }}>{t("cart", "Cart")}</Typography>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Stack>

        <Divider sx={{ my: 2 }} />

        {loading ? (
          <Stack alignItems="center" sx={{ py: 4 }}>
            <CircularProgress />
          </Stack>
        ) : items.length === 0 ? (
          <Typography sx={{ opacity: 0.8 }}>{t("cartEmpty", "Your cart is empty.")}</Typography>
        ) : (
          <Stack spacing={2}>
            {items.map((it) => {
              const p = it.product;
              const img = p?.images?.[0]?.url || "";
              return (
                <Box key={it._id} sx={{ border: "1px solid", borderColor: "divider", borderRadius: 2, p: 1.2 }}>
                  <Stack direction="row" spacing={1.2} alignItems="center">
                    <Avatar variant="rounded" src={img} sx={{ width: 56, height: 56 }} />
                    <Box sx={{ flex: 1 }}>
                      <Typography sx={{ fontWeight: 800 }} noWrap>
                        {p?.title || "Product"}
                      </Typography>
                      <Typography variant="caption" sx={{ opacity: 0.8 }}>
                        {it.size ? `Size: ${it.size} ` : ""}
                        {it.color ? `• Color: ${it.color}` : ""}
                      </Typography>
                    </Box>

                    <IconButton onClick={() => dispatch(removeFromCart(it._id))}>
                      <DeleteOutlineIcon />
                    </IconButton>
                  </Stack>

                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
                    <IconButton
                      size="small"
                      onClick={() => dispatch(updateCartQty({ itemId: it._id, qty: Math.max(1, (it.qty || 1) - 1) }))}
                      sx={{ border: "1px solid", borderColor: "divider", borderRadius: 2 }}
                    >
                      <RemoveIcon fontSize="small" />
                    </IconButton>

                    <Typography sx={{ width: 32, textAlign: "center", fontWeight: 800 }}>
                      {it.qty || 1}
                    </Typography>

                    <IconButton
                      size="small"
                      onClick={() => dispatch(updateCartQty({ itemId: it._id, qty: (it.qty || 1) + 1 }))}
                      sx={{ border: "1px solid", borderColor: "divider", borderRadius: 2 }}
                    >
                      <AddIcon fontSize="small" />
                    </IconButton>

                    <Box sx={{ flex: 1 }} />

                    <Typography sx={{ fontWeight: 900 }}>
                      {cart?.total ?? 0} {t("egp", "EGP")}
                    </Typography>
                  </Stack>
                </Box>
              );
            })}

            <Divider />

            <Stack spacing={1}>
              <Stack direction="row" justifyContent="space-between">
                <Typography sx={{ opacity: 0.8 }}>{t("subtotal", "Subtotal")}</Typography>
                <Typography sx={{ fontWeight: 900 }}>{cart?.subtotal ?? 0} {t("egp", "EGP")}</Typography>
              </Stack>

              <Stack direction="row" justifyContent="space-between">
                <Typography sx={{ opacity: 0.8 }}>{t("total", "Total")}</Typography>
                <Typography sx={{ fontWeight: 900 }}>{cart?.total ?? 0} {t("egp", "EGP")}</Typography>
              </Stack>

              <Button variant="outlined" onClick={() => dispatch(clearCart())} sx={{ fontWeight: 900, borderRadius: 2 }}>
                {t("clearCart", "Clear cart")}
              </Button>

              <Button variant="contained" sx={{ fontWeight: 900, borderRadius: 2 }}>
                {t("checkout", "Checkout")}
              </Button>
            </Stack>
          </Stack>
        )}
      </Box>
    </Drawer>
  );
}
