// ✅ ProductsPage.jsx (PATCH) - read keyword from URL (?keyword=...) + keep it synced
// only changes: import useSearchParams + effects + clearAll updates url
import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Stack,
  Button,
  TextField,
  MenuItem,
  Slider,
  Chip,
  FormControlLabel,
  Switch,
  Divider,
  Pagination,
  InputAdornment,
  Drawer,
  IconButton,
  useMediaQuery,
  useTheme,
  Tooltip,
  Skeleton,
} from "@mui/material";
import FiltersPanel from "./FiltersPanel";
import SearchIcon from "@mui/icons-material/Search";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import TuneIcon from "@mui/icons-material/Tune";
import CloseIcon from "@mui/icons-material/Close";
import ProductGridCard from "./ProductGridCard";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { useNavigate, useSearchParams } from "react-router-dom";

import { fetchCategories } from "../features/categories/catAction";
import { fetchProducts } from "../features/products/productsActions";
import ProductsGridSkeleton from "../components/product/ProductsGridSkeleton";
const DEFAULT_PRICE_MIN = 0;
const DEFAULT_PRICE_MAX = 2000;

function buildParams({
  keyword,
  type,
  category,
  sort,
  page,
  limit,
  priceRange,
  sizes,
  colors,
  onlyInStock,
}) {
  const [minPrice, maxPrice] = priceRange;

  const params = { page, limit, sort };

  if (keyword?.trim()) params.keyword = keyword.trim();
  if (type && type !== "all") params.type = type;
  if (category && category !== "all") params.category = category;

  if (minPrice !== DEFAULT_PRICE_MIN) params["price[gte]"] = Number(minPrice);
  if (maxPrice !== DEFAULT_PRICE_MAX) params["price[lte]"] = Number(maxPrice);

  if (sizes?.length) params["sizes[in]"] = sizes.join(",");
  if (colors?.length) params["colors[in]"] = colors.join(",");

  if (onlyInStock) params["quantity[gt]"] = 0;

  return params;
}
// ... keep your constants + helpers exactly as-is (TYPE_OPTIONS, SORT_OPTIONS, etc)
function useDebouncedValue(value, delay = 350) {
  const [debounced, setDebounced] = React.useState(value);

  React.useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);

  return debounced;
}
export default function ProductsPage() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language?.toLowerCase()?.startsWith("ar");
  const dir = isAr ? "rtl" : "ltr";

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // ✅ URL params
  const [searchParams, setSearchParams] = useSearchParams();

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const { list = [], listLoading, listError, total, limit: storeLimit } = useSelector((s) => s.products);
  const { items: catItems = [], loading: catLoading } = useSelector((s) => s.cat || {});

  // ✅ init keyword from URL
  const urlKeyword = searchParams.get("keyword") || "";

  const [keyword, setKeyword] = useState(urlKeyword);
  const [type, setType] = useState("all");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("-createdAt");

  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [sizes, setSizes] = useState([]);
  const [colors, setColors] = useState([]);
  const [onlyInStock, setOnlyInStock] = useState(false);

  const [page, setPage] = useState(1);

  const debouncedKeyword = useDebouncedValue(keyword, 350);
  const [openFilters, setOpenFilters] = useState(false);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  // ✅ لو اتغير URL keyword من Navbar (أو Back/Forward) حدّث state
  useEffect(() => {
    const next = urlKeyword;
    // تمنع loop / تكرار
    if ((next || "") !== (keyword || "")) setKeyword(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlKeyword]);

  // ✅ لما المستخدم يكتب داخل ProductsPage نحدّث URL (replace) عشان تقدر تعمل refresh/Share
  useEffect(() => {
    const k = (debouncedKeyword || "").trim();
    const current = (searchParams.get("keyword") || "").trim();
    if (k === current) return;

    const next = new URLSearchParams(searchParams);
    if (!k) next.delete("keyword");
    else next.set("keyword", k);

    setSearchParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedKeyword]);

  useEffect(() => {
    const params = buildParams({
      keyword: debouncedKeyword,
      type,
      category,
      sort,
      page,
      limit: storeLimit || 12,
      priceRange,
      sizes,
      colors,
      onlyInStock,
    });

    dispatch(fetchProducts(params));
  }, [
    dispatch,
    debouncedKeyword,
    type,
    category,
    sort,
    page,
    storeLimit,
    priceRange,
    sizes,
    colors,
    onlyInStock,
    i18n.language,
  ]);

  useEffect(() => {
    setPage(1);
  }, [debouncedKeyword, type, category, sort, priceRange, sizes, colors, onlyInStock]);

  const totalPages = useMemo(() => {
    const usedLimit = storeLimit || 12;
    return Math.max(Math.ceil((total || 0) / usedLimit), 1);
  }, [total, storeLimit]);

  const clearAll = () => {
    setKeyword("");
    setType("all");
    setCategory("all");
    setSort("-createdAt");
    setPriceRange([0, 2000]);
    setSizes([]);
    setColors([]);
    setOnlyInStock(false);
    setPage(1);

    // ✅ clear URL keyword too
    const next = new URLSearchParams(searchParams);
    next.delete("keyword");
    setSearchParams(next, { replace: true });
  };

  const toggleInArray = (value, setArr) => {
    setArr((prev) => (prev.includes(value) ? prev.filter((x) => x !== value) : [...prev, value]));
  };

  return (
    // ... keep your render exactly as-is
    // (no UI changes needed here, because keyword already drives the filter)
    <Box dir={dir} sx={{ py: { xs: 3, md: 5 } }}>
    
        {/* Header */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          alignItems={{ xs: "flex-start", md: "center" }}
          justifyContent="space-between"
          spacing={1.5}
          sx={{ mb: 2 }}
        >
          <Typography variant="h5" sx={{ fontWeight: 1000 }}>
            {t("allProducts")}
          </Typography>

          <Stack direction="row" spacing={1} alignItems="center">
            {isMobile ? (
              <>
                <Tooltip title={t("resetFilters")} arrow>
                  <IconButton onClick={clearAll} sx={{ border: "1px solid", borderColor: "divider", borderRadius: 2 }}>
                    <RestartAltIcon />
                  </IconButton>
                </Tooltip>

                <Tooltip title={t("filters")} arrow>
                  <IconButton onClick={() => setOpenFilters(true)} sx={{ border: "1px solid", borderColor: "divider", borderRadius: 2 }}>
                    <TuneIcon />
                  </IconButton>
                </Tooltip>
              </>
            ) : (
              <Button onClick={clearAll} startIcon={<RestartAltIcon />} sx={{ fontWeight: 900, textTransform: "none", borderRadius: 999 }}>
                {t("resetFilters")}
              </Button>
            )}
          </Stack>
        </Stack>

        {!isMobile && (
          <FiltersPanel
            t={t}
            keyword={keyword}
            setKeyword={setKeyword}
            type={type}
            setType={setType}
            category={category}
            setCategory={setCategory}
            sort={sort}
            setSort={setSort}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            sizes={sizes}
            setSizes={setSizes}
            colors={colors}
            setColors={setColors}
            onlyInStock={onlyInStock}
            setOnlyInStock={setOnlyInStock}
            catItems={catItems}
            catLoading={catLoading}
            toggleInArray={toggleInArray}
          />
        )}

        {listLoading ? (
          <ProductsGridSkeleton />
        ) : listError ? (
          <Typography color="error">{String(listError)}</Typography>
        ) : list.length === 0 ? (
          <Typography sx={{ opacity: 0.8 }}>{t("noProducts")}</Typography>
        ) : (
          <>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }, gap: 2 }}>
              {list.map((p) => (
                <ProductGridCard key={p._id} p={p} t={t} onOpen={() => navigate(`/products/${p._id}`)} />
              ))}
            </Box>

            <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
              <Pagination count={totalPages} page={page} onChange={(_, v) => setPage(v)} shape="rounded" />
            </Box>
          </>
        )}
     

      {isMobile && (
        <Drawer anchor={isAr ? "right" : "left"} open={openFilters} onClose={() => setOpenFilters(false)} PaperProps={{ sx: { width: 340 } }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ p: 2 }}>
            <Typography sx={{ fontWeight: 1000 }}>{t("filters")}</Typography>
            <IconButton onClick={() => setOpenFilters(false)}>
              <CloseIcon />
            </IconButton>
          </Stack>

          <Box sx={{ px: 2, pb: 1 }}>
            <Button fullWidth onClick={clearAll} startIcon={<RestartAltIcon />} variant="outlined" sx={{ fontWeight: 900, textTransform: "none", borderRadius: 2 }}>
              {t("resetFilters")}
            </Button>
          </Box>

          <Divider />

          <Box sx={{ p: 2 }}>
            <FiltersPanel
              compact
              t={t}
              keyword={keyword}
              setKeyword={setKeyword}
              type={type}
              setType={setType}
              category={category}
              setCategory={setCategory}
              sort={sort}
              setSort={setSort}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              sizes={sizes}
              setSizes={setSizes}
              colors={colors}
              setColors={setColors}
              onlyInStock={onlyInStock}
              setOnlyInStock={setOnlyInStock}
              catItems={catItems}
              catLoading={catLoading}
              toggleInArray={toggleInArray}
              onApply={() => setOpenFilters(false)}
            />
          </Box>
        </Drawer>
      )}
    </Box>
  );
}
