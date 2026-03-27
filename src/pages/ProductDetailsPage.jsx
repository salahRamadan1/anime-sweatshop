// src/pages/ProductDetailsPage.jsx
import React, { useEffect, useMemo, useState } from "react";
import { Box, Container, Stack, CircularProgress, Typography, Alert } from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-hot-toast";

import { fetchProductById } from "../features/products/productsActions";
import { clearProductDetails } from "../features/products/productDetailsSlice";
import { addToCart } from "../features/cart/cartActions";

import ProductDetailsLayout from "../components/product-details/ProductDetailsLayout";
import ProductHeader from "../components/product-details/ProductHeader";
import ProductGallery from "../components/product-details/ProductGallery";
import ProductPurchaseCard from "../components/product-details/ProductPurchaseCard";
import ProductTabs from "../components/product-details/ProductTabs";

import { normalizeColorName } from "../utils/product/colors";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  const { product, loading, error } = useSelector((s) => s.productDetails);

  useEffect(() => {
    dispatch(fetchProductById(id));
    return () => {
      dispatch(clearProductDetails());
    };
  }, [dispatch, id]);

  const images = useMemo(() => product?.images?.map((x) => x.url).filter(Boolean) || [], [product]);
  const sizes = useMemo(() => product?.sizes || [], [product]);
  const colorsNames = useMemo(
    () => (product?.colors || []).map(normalizeColorName).filter(Boolean),
    [product]
  );

  const [activeImg, setActiveImg] = useState(null);
  useEffect(() => {
    setActiveImg(images[0] || null);
  }, [images]);

  const [size, setSize] = useState("");
  useEffect(() => {
    setSize(sizes[0] || "");
  }, [sizes]);

  const [colorName, setColorName] = useState("");
  useEffect(() => {
    setColorName(colorsNames[0] || "");
  }, [colorsNames]);

  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState(0);

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Stack alignItems="center" spacing={2}>
          <CircularProgress />
          <Typography sx={{ opacity: 0.8 }}>{t("loading", "Loading...")}</Typography>
        </Stack>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Alert severity="error" sx={{ borderRadius: 2 }}>
          {error}
        </Alert>
      </Container>
    );
  }

  if (!product) return null;

  const handleAddToCart = () => {
    const payload = {
      productId: product._id,
      qty,
      size: size || "",
      color: colorName || "",
    };

    dispatch(addToCart(payload))
      .unwrap()
      .then(() => toast.success(t("addedToCart", "Added to cart 🛒")))
      .catch((e) => toast.error(typeof e === "string" ? e : t("failed", "Failed")));
  };

  return (
    <Box sx={{ py: { xs: 3, md: 1 } }}>
      <Container maxWidth="lg">
        <Stack spacing={3}>
          <ProductHeader
            product={product}
            isRTL={isRTL}
            onGoHome={() => navigate("/")}
            onGoProducts={() => navigate("/products")}
          />

          <ProductDetailsLayout
            left={<ProductGallery images={images} activeImg={activeImg} onSelect={setActiveImg} />}
            right={
              <ProductPurchaseCard
                product={product}
                sizes={sizes}
                colorsNames={colorsNames}
                size={size}
                onSize={setSize}
                colorName={colorName}
                onColor={setColorName}
                qty={qty}
                onQty={setQty}
                onAddToCart={handleAddToCart}
              >
                <ProductTabs product={product} tab={tab} onTab={setTab} />
              </ProductPurchaseCard>
            }
          />
        </Stack>
      </Container>
    </Box>
  );
}
