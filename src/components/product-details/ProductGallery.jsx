// src/components/product-details/ProductGallery.jsx
import React from "react";
import { Box, Paper, Stack } from "@mui/material";
import { useTheme } from "@mui/material/styles";

export default function ProductGallery({ images, activeImg, onSelect }) {
  const theme = useTheme();

  const current = activeImg || images?.[0] || "";

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        borderRadius: 1,
        border: "1px solid",
        borderColor: "divider",
        bgcolor: theme.palette.mode === "dark" ? "rgba(255,255,255,0.03)" : "background.paper",
        display: "flex",
        justifyContent: "space-around",
      }}
    >
      <Box
        sx={{
          width: "100%",
          aspectRatio: "1 / 1",
          overflow: "hidden",
          borderRadius: 3,
        }}
      >
        <Box
          component="img"
          src={current}
          alt="product"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            marginRight: "5px",
          }}
        />
      </Box>

      <Stack
        direction="row"
        spacing={1.2}
        sx={{
          mt: 2,
          overflowX: "auto",
          pb: 0.5,
          flexDirection: "column",
          justifyItems: "center",
          alignItems: "center",
          margin: "20px",
        }}
      >
        {(images || []).map((img) => (
          <Box
            key={img}
            onClick={() => onSelect(img)}
            role="button"
            sx={{
              flex: "0 0 auto",
              width: 82,
              height: 82,
              borderRadius: 2,
              overflow: "hidden",
              cursor: "pointer",
              border: "2px solid",
              borderColor: current === img ? "primary.main" : "divider",
              opacity: current === img ? 1 : 0.85,
              mb: 1,
            }}
          >
            <Box component="img" src={img} alt="thumb" sx={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </Box>
        ))}
      </Stack>
    </Paper>
  );
}
