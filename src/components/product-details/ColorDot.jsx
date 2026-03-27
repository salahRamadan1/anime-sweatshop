// src/components/product-details/ColorDot.jsx
import React from "react";
import { Box } from "@mui/material";

export default function ColorDot({ hex, selected, onClick, label }) {
  return (
    <Box
      onClick={onClick}
      role="button"
      aria-label={label}
      title={label}
      sx={{
        width: 28,
        height: 28,
        borderRadius: "50%",
        cursor: "pointer",
        bgcolor: hex || "transparent",
        border: selected ? "2px solid" : "1px solid",
        borderColor: selected ? "primary.main" : "divider",
        boxShadow: selected ? 3 : 0,
      }}
    />
  );
}
