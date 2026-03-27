// src/components/product-details/ProductDetailsLayout.jsx
import React from "react";
import { Grid } from "@mui/material";

export default function ProductDetailsLayout({ left, right }) {
  return (
    <Grid container spacing={{ xs: 2, md: 3 }} sx={{ display: "flex" }}>
      <Grid size={{ xs: 12, sm: 12, md: 8 }}>{left}</Grid>
      <Grid size={{ xs: 12, sm: 12, md: 4 }}>{right}</Grid>
    </Grid>
  );
}
