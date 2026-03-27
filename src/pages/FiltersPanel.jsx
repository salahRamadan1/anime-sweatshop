// ✅ src/pages/FiltersPanel.jsx
import React from "react";
import {
  Box,
  TextField,
  MenuItem,
  Slider,
  Chip,
  FormControlLabel,
  Switch,
  Divider,
  Stack,
  Typography,
  Button,
  InputAdornment,
  Skeleton,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

// ===== options =====
const TYPE_OPTIONS = ["all", "tshirt", "sweatshirt", "hoodie", "other"];

const SORT_OPTIONS = [
  { value: "-createdAt", labelKey: "sortNewest" },
  { value: "-sold", labelKey: "sortBest" },
  { value: "price", labelKey: "sortPriceLow" },
  { value: "-price", labelKey: "sortPriceHigh" },
];

const SIZE_OPTIONS = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "ONE_SIZE"];

const COLOR_OPTIONS = [
  { key: "Black", hex: "#111111" },
  { key: "White", hex: "#FFFFFF" },
  { key: "Gray", hex: "#8A8F98" },
  { key: "Red", hex: "#E11D48" },
  { key: "Blue", hex: "#1E5EFF" },
  { key: "Green", hex: "#16A34A" },
  { key: "Yellow", hex: "#F59E0B" },
  { key: "Pink", hex: "#EC4899" },
  { key: "Purple", hex: "#7C3AED" },
  { key: "Brown", hex: "#7C4A2D" },
];

export default function FiltersPanel({
  compact = false,
  onApply,

  t,
  keyword,
  setKeyword,
  type,
  setType,
  category,
  setCategory,
  sort,
  setSort,
  priceRange,
  setPriceRange,
  sizes,
  setSizes,
  colors,
  setColors,
  onlyInStock,
  setOnlyInStock,

  catItems = [],
  catLoading = false,

  toggleInArray,
}) {
  // fallback لو مش باعت toggleInArray
  const toggle = toggleInArray
    ? toggleInArray
    : (value, setter) =>
        setter((prev) => (prev.includes(value) ? prev.filter((x) => x !== value) : [...prev, value]));

  return (
    <Box
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        p: 1.6,
        mb: 2,
        bgcolor: "background.paper",
      }}
    >
      {/* Row 1 */}
      <Stack direction={{ xs: "column", md: "row" }} spacing={1.5} sx={{ mb: 1.5 }}>
        <TextField
          fullWidth
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder={t("searchPlaceholder")}
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />

        <TextField
          select
          size="small"
          value={type}
          onChange={(e) => setType(e.target.value)}
          sx={{ minWidth: 160 }}
          label={t("type")}
        >
          {TYPE_OPTIONS.map((x) => (
            <MenuItem key={x} value={x}>
              {t(`type_${x}`)}
            </MenuItem>
          ))}
        </TextField>

  
        <TextField
          select
          size="small"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          sx={{ minWidth: 180 }}
          label={t("sort")}
        >
          {SORT_OPTIONS.map((x) => (
            <MenuItem key={x.value} value={x.value}>
              {t(x.labelKey)}
            </MenuItem>
          ))}
        </TextField>
      </Stack>

      {/* Row 2 */}
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
        <Box sx={{ flex: 1 }}>
          <Typography sx={{ fontWeight: 900, mb: 0.6 }}>
            {t("priceRange")}: {priceRange[0]} - {priceRange[1]}
          </Typography>
          <Slider
            value={priceRange}
            onChange={(_, v) => setPriceRange(v)}
            valueLabelDisplay="auto"
            min={0}
            max={2000}
            step={10}
          />
        </Box>

        <FormControlLabel
          control={<Switch checked={onlyInStock} onChange={(e) => setOnlyInStock(e.target.checked)} />}
          label={t("onlyInStock")}
        />
      </Stack>

      <Divider sx={{ my: 1.4 }} />

      {/* Sizes + Colors */}
      <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
        <Box sx={{ flex: 1 }}>
          <Typography sx={{ fontWeight: 900, mb: 0.8 }}>{t("sizes")}</Typography>
          <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1 }}>
            {SIZE_OPTIONS.map((s) => {
              const selected = sizes.includes(s);
              return (
                <Chip
                  key={s}
                  label={t(`size_${s}`)}
                  clickable
                  onClick={() => toggle(s, setSizes)}
                  variant={selected ? "filled" : "outlined"}
                  sx={{
                    fontWeight: 900,
                    borderRadius: 999,
                    ...(selected
                      ? { bgcolor: "primary.main", color: "primary.contrastText", borderColor: "primary.main" }
                      : {}),
                  }}
                />
              );
            })}
          </Stack>
        </Box>

        <Box sx={{ flex: 1 }}>
          <Typography sx={{ fontWeight: 900, mb: 0.8 }}>{t("colors")}</Typography>
          <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1 }}>
            {COLOR_OPTIONS.map((c) => {
              const selected = colors.includes(c.key);
              return (
                <Chip
                  key={c.key}
                  clickable
                  onClick={() =>
                    setColors((prev) => (prev.includes(c.key) ? prev.filter((x) => x !== c.key) : [...prev, c.key]))
                  }
                  label={t(`color_${c.key}`)}
                  avatar={
                    <Box
                      sx={{
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        bgcolor: c.hex,
                        border: "1px solid",
                        borderColor: "divider",
                        boxShadow: c.key === "white" ? "inset 0 0 0 1px rgba(0,0,0,.25)" : "none",
                      }}
                    />
                  }
                  variant={selected ? "filled" : "outlined"}
                  sx={{
                    fontWeight: 900,
                    borderRadius: 999,
                    ...(selected
                      ? { bgcolor: "primary.main", color: "primary.contrastText", borderColor: "primary.main" }
                      : {}),
                  }}
                />
              );
            })}
          </Stack>
        </Box>
      </Stack>

      {compact && (
        <>
          <Divider sx={{ my: 1.4 }} />
          <Button fullWidth variant="contained" sx={{ fontWeight: 1000 }} onClick={onApply}>
            {t("apply")}
          </Button>
        </>
      )}
    </Box>
  );
}
