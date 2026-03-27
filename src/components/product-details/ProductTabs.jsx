// src/components/product-details/ProductTabs.jsx
import React from "react";
import { Tabs, Tab, Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function ProductTabs({ product, tab, onTab }) {
  const { t } = useTranslation();

  return (
    <>
      <Tabs
        value={tab}
        onChange={(_, v) => onTab(v)}
        variant="scrollable"
        scrollButtons="auto"
        sx={{
          minHeight: 40,
          "& .MuiTab-root": { minHeight: 40, fontWeight: 900 },
        }}
      >
        <Tab label={t("description", "Description")} />
        <Tab label={t("details", "Details")} />
        <Tab label={t("shipping", "Shipping")} />
      </Tabs>

      <Box sx={{ pt: 2 }}>
        {tab === 0 && (
          <Typography variant="body2" sx={{ whiteSpace: "pre-line", opacity: 0.9 }}>
            {product?.description || ""}
          </Typography>
        )}

        {tab === 1 && (
          <Typography variant="body2" sx={{ whiteSpace: "pre-line", opacity: 0.9 }}>
            {t("type", "Type")}: {product?.type || "-"}
            {"\n"}
            {t("sold", "Sold")}: {product?.sold ?? 0}
            {"\n"}
            {t("createdAt", "Created")}:{" "}
            {product?.createdAt ? new Date(product.createdAt).toLocaleDateString() : "-"}
          </Typography>
        )}

        {tab === 2 && (
          <Typography variant="body2" sx={{ whiteSpace: "pre-line", opacity: 0.9 }}>
            {t("shippingText", "Shipping in Egypt within 2-4 business days.")}
          </Typography>
        )}
      </Box>
    </>
  );
}
