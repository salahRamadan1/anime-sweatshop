import { Box, Button, Divider, TextField, Typography, useTheme } from '@mui/material'
import React, { useMemo, useState } from 'react'
import GoogleLoginButton from './GoogleLoginButton'
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from "react-redux";
import { login } from '../../features/auth/authService';

export default function LoginForm() {
    const theme = useTheme();
    const { t, i18n } = useTranslation();
    const isDark = theme.palette.mode === "dark";
    const isAr = i18n.language?.startsWith("ar");
    const dir = isAr ? "rtl" : "ltr";
    const fieldSx = useMemo(
        () => ({
            "& .MuiOutlinedInput-root": {
                borderRadius: 3,
                background: isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)",
                backdropFilter: "blur(6px)",
                "& fieldset": {
                    borderColor: isDark ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.12)",
                },
                "&:hover fieldset": { borderColor: "rgba(255,107,0,0.35)" },
                "&.Mui-focused fieldset": {
                    borderColor: "rgba(255,107,0,0.65)",
                    boxShadow: "0 0 0 3px rgba(255,107,0,0.10)",
                },
            },
            "& .MuiInputLabel-root": {
                color: isDark ? "rgba(255,255,255,0.65)" : "rgba(0,0,0,0.55)",
            },
            "& .MuiInputBase-input": {
                color: isDark ? "rgba(255,255,255,0.92)" : "rgba(0,0,0,0.90)",
            },
        }),
        [isDark]
    );
    const gradientBtnSx = useMemo(
        () => ({
            borderRadius: 999,
            fontWeight: 900,
            py: 1.1,
            background:
                "linear-gradient(90deg, rgba(255,107,0,1), rgba(124,77,255,1))",
            boxShadow: "0 12px 34px rgba(255,107,0,0.18)",
            "&:hover": { filter: "brightness(1.07)" },
        }),
        []
    );
    const [form, setForm] = useState({ email: "", password: "" });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));


    };

    const dispatch = useDispatch();
    const { loading, error } = useSelector((s) => s.auth);
    const handleLogin = async () => {
        const res = await dispatch(login(form));
        console.log(res);


    };
    return (
        <Box sx={{ display: "grid", gap: 1.6 }}>
            <TextField
                name="email"
                value={form.email}
                onChange={handleChange}
                label={t("auth.email")}
                type="email"
                fullWidth
                sx={fieldSx}
                InputProps={{
                    startAdornment: (
                        <Box sx={{ mr: 1, opacity: 0.75, display: "flex" }}>
                            <PersonOutlineIcon fontSize="small" />
                        </Box>
                    ),
                }}
            />


            <TextField
                name="password"
                value={form.password}
                onChange={handleChange}
                label={t("auth.password")}
                type="password" // ✅ كانت غلط
                fullWidth
                sx={fieldSx}
                InputProps={{
                    startAdornment: (
                        <Box sx={{ mr: 1, opacity: 0.75, display: "flex" }}>
                            <LockOutlinedIcon fontSize="small" />
                        </Box>
                    ),
                }}
            />

            {/* لو عايز تظهر error */}
            {error && (
                <Typography sx={{ fontSize: 12, color: "error.main" }}>
                    {error}
                </Typography>
            )}

            <Button
                fullWidth
                variant="contained"
                sx={gradientBtnSx}
                onClick={handleLogin}
                disabled={loading || !form.email || !form.password}
            >
                {loading ? "..." : t("auth.login")}
            </Button>

            <Divider
                sx={{
                    my: 2,
                    opacity: 0.12,
                    "&::before, &::after": {
                        borderColor: isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.12)",
                    },
                }}
            >
                <GoogleLoginButton />
            </Divider>

            <Typography sx={{ fontSize: 12, opacity: 0.6, textAlign: "center" }}>
                {t("auth.terms")}
            </Typography>
        </Box>
    )
}
