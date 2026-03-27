import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Stack,
  MenuItem,
  TextField,
  Grid,
  Pagination,
  Alert,
  Skeleton,
  Button,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { fetchMyWishlist, removeFromWishlist } from "../features/wishList/wishList.Actions";

export default function Wishlist() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { items, pagination, loadingList, error, loadingById } = useSelector((s) => s.wishlist);

  const [page, setPage] = useState(1);
  const [limit] = useState(12);
  const [sort, setSort] = useState("newest");

  useEffect(() => {
    dispatch(fetchMyWishlist({ page, limit, sort }));
  }, [dispatch, page, limit, sort]);

  const isEmpty = !loadingList && (!items || items.length === 0);

  return (
    <Box sx={{ py: 3 }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems="center"
        justifyContent="space-between"
        spacing={2}
      >
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 950 }}>
            {t("wishlist.title")}
          </Typography>
          <Typography sx={{ opacity: 0.7, mt: 0.5 }}>
            {pagination?.totalItems || 0} {t("wishlist.items")}
          </Typography>
        </Box>

        <Stack direction="row" spacing={1} alignItems="center">
          <TextField
            select
            size="small"
            value={sort}
            onChange={(e) => {
              setPage(1);
              setSort(e.target.value);
            }}
            sx={{ minWidth: 170 }}
            label={t("wishlist.sort")}
          >
            <MenuItem value="newest">{t("wishlist.sortNewest")}</MenuItem>
            <MenuItem value="oldest">{t("wishlist.sortOldest")}</MenuItem>
          </TextField>
        </Stack>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {String(error)}
        </Alert>
      )}

      {loadingList ? (
        <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 12, sm: 12, md: 12 }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <Grid size={{ xs: 12, sm: 4, md: 3 }}key={i}>
              <Box sx={{ borderRadius: 2, overflow: "hidden", border: "1px solid", borderColor: "divider" }}>
                <Skeleton variant="rectangular" height={220} />
                <Box sx={{ p: 1.2 }}>
                  <Skeleton width="80%" />
                  <Skeleton width="60%" />
                  <Skeleton width="40%" />
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      ) : isEmpty ? (
        <Box sx={{ mt: 4, textAlign: "center" }}>
          <Typography sx={{ fontWeight: 900 }} variant="h6">
            {t("wishlist.emptyTitle")}
          </Typography>
          <Typography sx={{ opacity: 0.7, mt: 1 }}>
            {t("wishlist.emptyDesc")}
          </Typography>
          <Button
            sx={{ mt: 2, fontWeight: 900 }}
            variant="contained"
            onClick={() => navigate("/products")}
          >
            {t("wishlist.browse")}
          </Button>
        </Box>
      ) : (
        <>
          <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 12, sm: 12, md: 12 }}>
            {items.map((p) => {
              const pid = String(p?._id || p?.productId || p?.product?._id);
              const img = p?.images?.[0]?.url || "https://picsum.photos/seed/wishlist/700/900";
              const title = p?.title || p?.name || t("wishlist.product");
              const price = p?.priceAfterDiscount ?? p?.price ?? 0;
              const isRemoving = !!loadingById?.[pid];

              return (
                <Grid size={{ xs: 2, sm: 4, md: 4 }} key={pid}>
                  <Box
                    sx={{
                      borderRadius: 2,
                      overflow: "hidden",
                      border: "1px solid",
                      borderColor: "divider",
                      bgcolor: "background.paper",
                      transition: "transform .2s ease, box-shadow .2s ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: (theme) =>
                          theme.palette.mode === "dark"
                            ? "0 18px 55px rgba(0,0,0,0.45)"
                            : "0 16px 45px rgba(0,0,0,0.12)",
                      },
                    }}
                  >
                    <Box
                      component="img"
                      src={img}
                      alt={title}
                      sx={{ width: "100%", height: 220, objectFit: "cover", cursor: "pointer" }}
                      onClick={() => navigate(`/products/${pid}`)}
                    />

                    <Box sx={{ p: 1.2 }}>
                      <Typography sx={{ fontWeight: 950 }} fontSize={13} noWrap title={title}>
                        {title}
                      </Typography>

                      <Typography sx={{ fontWeight: 900, mt: 0.7 }} color="primary" fontSize={13}>
                        {price}{" "}
                        <Typography component="span" sx={{ opacity: 0.7 }} fontSize={12}>
                          {t("currency")}
                        </Typography>
                      </Typography>

                      <Button
                        fullWidth
                        size="small"
                        startIcon={<DeleteOutlineIcon />}
                        sx={{ mt: 1.2, fontWeight: 900 }}
                        variant="outlined"
                        color="error"
                        disabled={isRemoving}
                        onClick={() => dispatch(removeFromWishlist(pid))}
                      >
                        {t("wishlist.remove")}
                      </Button>
                    </Box>
                  </Box>
                </Grid>
              );
            })}
          </Grid>

          {pagination?.totalPages > 1 && (
            <Stack alignItems="center" sx={{ mt: 3 }}>
              <Pagination
                page={pagination.page || page}
                count={pagination.totalPages || 1}
                onChange={(_, value) => setPage(value)}
              />
            </Stack>
          )}
        </>
      )}
    </Box>
  );
}
