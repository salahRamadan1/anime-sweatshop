import { useTheme, useMediaQuery, Box, Skeleton } from "@mui/material";

export default function ProductsGridSkeleton() {
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up("md"));

  const items = Array.from({ length: isMdUp ? 12 : 6 });

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
        gap: 2,
      }}
    >
      {items.map((_, i) => (
        <Box
          key={i}
          sx={{
            borderRadius: 2,
            overflow: "hidden",
            border: "1px solid",
            borderColor: "divider",
            bgcolor: "background.paper",
          }}
        >
          <Skeleton variant="rectangular" height={220} animation="wave" />
          <Box sx={{ p: 1.2 }}>
            <Skeleton height={18} width="85%" animation="wave" />
            <Box sx={{ mt: 1, display: "flex", gap: 1, flexWrap: "wrap" }}>
              <Skeleton variant="rounded" height={24} width={60} animation="wave" />
              <Skeleton variant="rounded" height={24} width={70} animation="wave" />
            </Box>
            <Skeleton sx={{ mt: 1 }} height={18} width="60%" animation="wave" />
          </Box>
        </Box>
      ))}
    </Box>
  );
}
