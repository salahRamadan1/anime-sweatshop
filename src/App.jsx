import React, { useContext, useEffect, useState } from "react";
import { Box, Container } from "@mui/material";
import { useTranslation } from "react-i18next";
import ColorModeProvider, { ColorModeContext } from "./theme/ColorModeProvider";
import AppBarKage from "./layout/AppBar/AppBarKage";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "./features/auth/authSlice";
import { isTokenExpired } from "./features/token/isTokenExpired";

import { Routes, Route, useNavigate } from "react-router-dom";

// صفحاتك/سكشنز
import Home from "./pages/Home";
import StickyFooter from "./components/footer/StickyFooter";
import ProductsPage from "./pages/ProductsPage";
import { fetchMyWishlist } from "./features/wishList/wishList.Actions";
import Wishlist from "./pages/Wishlist";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import CartPage from "./pages/CartPage";

function AppContent({ lang, setLang }) {
  const { i18n } = useTranslation();
  const { toggleColorMode } = useContext(ColorModeContext);

  const dispatch = useDispatch();
  const navigate = useNavigate();


  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) dispatch(fetchMyWishlist({ page: 1, limit: 50, sort: "newest" }));
  }, [dispatch]);
  const token = useSelector((state) => state.auth.token);

  const toggleLang = () => {
    const next = lang === "en" ? "ar" : "en";
    setLang(next);
    localStorage.setItem("lang", next);
    i18n.changeLanguage(next);

    // ✅ optional: لو بتضبط dir في ColorModeProvider/Theme provider
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  };

  useEffect(() => {
    if (token && isTokenExpired(token)) dispatch(logout());
  }, [token, dispatch]);

  return (
    <Box sx={{ minHeight: "100vh", pb: { xs: 12, md: 10 } }}>
      <AppBarKage
        cartCount={2}
        wishCount={1}
        onToggleTheme={toggleColorMode}
        onToggleLang={toggleLang}
        onNavigate={(path) => navigate(path)}
      />

      <Container sx={{ py: 4 }} maxWidth>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Home />

              </>
            }
          />

          {/* صفحات بسيطة مؤقتًا */}
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/products/:id" element={<ProductDetailsPage />} />
          <Route path="/cart" element={<CartPage />} />
          
          <Route path="/profile" element={<div>Profile Page</div>} />
          <Route path="/orders" element={<div>Orders Page</div>} />

          <Route path="*" element={<div>404</div>} />
        </Routes>
        <StickyFooter />

      </Container>
    </Box>
  );
}

export default function App() {
  const [lang, setLang] = useState(localStorage.getItem("lang") || "en");

  return (
    <ColorModeProvider lang={lang}>
      <AppContent lang={lang} setLang={setLang} />
    </ColorModeProvider>
  );
}
