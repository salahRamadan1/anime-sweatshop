// src/components/auth/GoogleLoginButton.jsx
import React from "react";
import { Box, useTheme } from "@mui/material";
import { GoogleLogin } from "@react-oauth/google";
import { useDispatch, useSelector } from "react-redux";
 import { useTranslation } from "react-i18next";
import { googleLogin } from "../../features/auth/authService";

export default function GoogleLoginButton() {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { i18n } = useTranslation();
  const { loading } = useSelector((s) => s.auth);

  const isDark = theme.palette.mode === "dark";
  const isAr = i18n.language?.startsWith("ar");

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        direction: isAr ? "rtl" : "ltr",
      }}
    >
      <GoogleLogin
        onSuccess={(credRes) => {
          const credential = credRes?.credential;
          if (!credential) return;
          dispatch(googleLogin({ credential }));
        }}
        onError={() => {
          console.log("Google Login Failed");
        }}
        useOneTap={false}
        theme={isDark ? "filled_black" : "outline"}
        shape="pill"
        size="large"
        width="100%"
        disabled={loading}
      />
    </Box>
  );
}
