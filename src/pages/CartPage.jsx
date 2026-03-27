import React, { useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Stack,
  Paper,
  Divider,
  Button,
  IconButton,
  Avatar,
  CircularProgress,
  Alert,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { useDispatch, useSelector } from "react-redux";
import { fetchMyCart, updateCartQty, removeFromCart, clearCart } from "../features/cart/cartActions";
import { selectCart } from "../features/cart/cartSlice";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

function EmptyCartState({ onGoProducts, onGoHome, t }) {
  return (
    <Box
      sx={{
        minHeight: { xs: 320, md: 380 },
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        px: 2,
      }}
    >
      <Box sx={{ width: "100%", maxWidth: 560 }}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, sm: 3.2 },
            borderRadius: 3,
            border: "1px solid",
            borderColor: "divider",
            bgcolor: (theme) =>
              theme.palette.mode === "dark"
                ? "rgba(255,255,255,0.03)"
                : "background.paper",
          }}
        >
          <Stack spacing={1.6} alignItems="center">
            <Box
              sx={{
                width: 92,
                height: 92,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                border: "1px solid",
                borderColor: "divider",
                bgcolor: (theme) =>
                  theme.palette.mode === "dark"
                    ? "rgba(255,255,255,0.04)"
                    : "rgba(0,0,0,0.03)",
              }}
            >
              <ShoppingBagOutlinedIcon sx={{ fontSize: 38, opacity: 0.9 }} />
            </Box>

            <Typography variant="h6" sx={{ fontWeight: 950 }}>
              {t("cartEmptyTitle", "Your cart is empty")}
            </Typography>

            <Typography sx={{ opacity: 0.8 }}>
              {t("cartEmptyDesc", "Browse products and add what you love to your cart.")}
            </Typography>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={1} sx={{ width: "100%", mt: 1 }}>
              <Button
                fullWidth
                variant="contained"
                sx={{ fontWeight: 950, borderRadius: 2, py: 1.15 }}
                onClick={onGoProducts}
              >
                {t("goToProducts", "Go to Products")}
              </Button>

              <Button
                fullWidth
                variant="outlined"
                sx={{ fontWeight: 950, borderRadius: 2, py: 1.15 }}
                onClick={onGoHome}
              >
                {t("backHome", "Back Home")}
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Box>
    </Box>
  );
}

export default function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const cart = useSelector(selectCart);
  const loading = useSelector((s) => s.cart.loading);
  const error = useSelector((s) => s.cart.error);

  useEffect(() => {
    dispatch(fetchMyCart());
  }, [dispatch]);

  const items = cart?.items || [];
  const isEmpty = !loading && items.length === 0;

  return (
    <Box sx={{ py: { xs: 2, md: 3 } }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          alignItems={{ xs: "flex-start", sm: "center" }}
          justifyContent="space-between"
          spacing={1}
          sx={{ mb: 2 }}
        >
          <Typography variant="h4" sx={{ fontWeight: 950 }}>
            {t("cart", "Cart")}
          </Typography>

          <Button
            variant="text"
            onClick={() => navigate("/products")}
            sx={{ fontWeight: 900 }}
          >
            {t("continueShopping", "Continue shopping")}
          </Button>
        </Stack>

        {error ? (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {error}
          </Alert>
        ) : null}

        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="flex-start">
          {/* Items */}
          <Paper
            elevation={0}
            sx={{
              flex: 1,
              p: { xs: 1.5, sm: 2 },
              borderRadius: 2,
              border: "1px solid",
              borderColor: "divider",
              width: "100%",
              minHeight: 220,
            }}
          >
            {loading ? (
              <Stack alignItems="center" sx={{ py: 6 }}>
                <CircularProgress />
                <Typography sx={{ mt: 1, opacity: 0.75 }}>
                  {t("loading", "Loading...")}
                </Typography>
              </Stack>
            ) : items.length === 0 ? (
              <EmptyCartState
                t={t}
                onGoProducts={() => navigate("/products")}
                onGoHome={() => navigate("/")}
              />
            ) : (
              <Stack spacing={2}>
                {items.map((it) => {
                  const p = it.product;
                  const img = p?.images?.[0]?.url || "";
                  const title = p?.title || t("product", "Product");

                  return (
                    <Box key={it._id}>
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Avatar
                          variant="rounded"
                          src={img}
                          alt={title}
                          sx={{
                            width: 68,
                            height: 68,
                            borderRadius: 2,
                            border: "1px solid",
                            borderColor: "divider",
                          }}
                        />

                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Typography sx={{ fontWeight: 950 }} noWrap>
                            {title}
                          </Typography>

                          <Typography variant="caption" sx={{ opacity: 0.8 }}>
                            {it.size ? `${t("size", "Size")}: ${it.size} ` : ""}
                            {it.color ? `• ${t("color", "Color")}: ${it.color}` : ""}
                          </Typography>

                          <Typography variant="caption" sx={{ display: "block", mt: 0.5, opacity: 0.85 }}>
                            {t("unitPrice", "Unit price")}:{" "}
                            <b>{(p?.priceAfterDiscount && p.priceAfterDiscount > 0 ? p.priceAfterDiscount : p?.price) ?? 0}</b>{" "}
                            {t("egp", "EGP")}
                          </Typography>
                        </Box>

                        <IconButton
                          onClick={() => dispatch(removeFromCart(it._id))}
                          aria-label="remove"
                        >
                          <DeleteOutlineIcon />
                        </IconButton>
                      </Stack>

                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
                        <IconButton
                          size="small"
                          onClick={() =>
                            dispatch(
                              updateCartQty({
                                itemId: it._id,
                                qty: Math.max(1, (it.qty || 1) - 1),
                              })
                            )
                          }
                          sx={{ border: "1px solid", borderColor: "divider", borderRadius: 2 }}
                        >
                          <RemoveIcon fontSize="small" />
                        </IconButton>

                        <Typography sx={{ width: 40, textAlign: "center", fontWeight: 950 }}>
                          {it.qty || 1}
                        </Typography>

                        <IconButton
                          size="small"
                          onClick={() =>
                            dispatch(
                              updateCartQty({
                                itemId: it._id,
                                qty: (it.qty || 1) + 1,
                              })
                            )
                          }
                          sx={{ border: "1px solid", borderColor: "divider", borderRadius: 2 }}
                        >
                          <AddIcon fontSize="small" />
                        </IconButton>

                        <Box sx={{ flex: 1 }} />

                        {/* Line total (UI فقط) */}
                        <Typography sx={{ fontWeight: 950 }}>
                          {(((p?.priceAfterDiscount && p.priceAfterDiscount > 0 ? p.priceAfterDiscount : p?.price) ?? 0) * (it.qty || 1)).toFixed(0)}{" "}
                          {t("egp", "EGP")}
                        </Typography>
                      </Stack>

                      <Divider sx={{ mt: 2 }} />
                    </Box>
                  );
                })}
              </Stack>
            )}
          </Paper>

          {/* Summary (تظهر بس لو في عناصر) */}
          {items.length > 0 && (
            <Paper
              elevation={0}
              sx={{
                width: { xs: "100%", md: 360 },
                p: 2,
                borderRadius: 2,
                border: "1px solid",
                borderColor: "divider",
                position: { md: "sticky" },
                top: { md: 16 },
              }}
            >
              <Typography sx={{ fontWeight: 950, mb: 1 }}>
                {t("summary", "Summary")}
              </Typography>

              <Divider sx={{ mb: 2 }} />

              <Stack spacing={1}>
                <Stack direction="row" justifyContent="space-between">
                  <Typography sx={{ opacity: 0.8 }}>{t("subtotal", "Subtotal")}</Typography>
                  <Typography sx={{ fontWeight: 950 }}>
                    {cart?.subtotal ?? 0} {t("egp", "EGP")}
                  </Typography>
                </Stack>

                <Stack direction="row" justifyContent="space-between">
                  <Typography sx={{ opacity: 0.8 }}>{t("total", "Total")}</Typography>
                  <Typography sx={{ fontWeight: 950 }}>
                    {cart?.total ?? 0} {t("egp", "EGP")}
                  </Typography>
                </Stack>

                <Divider sx={{ my: 1 }} />

                <Button
                  variant="outlined"
                  onClick={() => dispatch(clearCart())}
                  disabled={loading}
                  sx={{ fontWeight: 950, borderRadius: 2 }}
                >
                  {t("clearCart", "Clear cart")}
                </Button>

                <Button
                  variant="contained"
                  disabled={loading}
                  sx={{ fontWeight: 950, borderRadius: 2 }}
                  onClick={() => navigate("/checkout")}
                >
                  {t("checkout", "Checkout")}
                </Button>
              </Stack>
            </Paper>
          )}
        </Stack>
      </Container>
    </Box>
  );
}
