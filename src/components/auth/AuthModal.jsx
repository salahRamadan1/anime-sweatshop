import React, { useEffect, useMemo, useState } from "react";
import {
    Dialog,
    DialogContent,
    Tabs,
    Tab,
    Box,
    IconButton,
    Typography,
    Divider,
    TextField,
    Button,
    Stack,
    Chip,
    useTheme,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import { useTranslation } from "react-i18next";
import GoogleLoginButton from "./GoogleLoginButton";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";

export default function AuthModal({ open, onClose, initialTab = 0 }) {

    const theme = useTheme();
    const { t, i18n } = useTranslation();

    const isDark = theme.palette.mode === "dark";
    const isAr = i18n.language?.startsWith("ar");
    const dir = isAr ? "rtl" : "ltr";
    const [tab, setTab] = useState(initialTab);

    useEffect(() => {
        if (open) setTab(initialTab);
    }, [open, initialTab]);
    const paperSx = useMemo(() => {
        if (isDark) {
            return {
                borderRadius: 2,
                overflow: "hidden",
                border: "1px solid rgba(255,107,0,0.25)",
                background:
                    "radial-gradient(1200px 400px at 20% 0%, rgba(255,107,0,0.18), transparent 60%)," +
                    "radial-gradient(900px 300px at 80% 20%, rgba(124,77,255,0.16), transparent 55%)," +
                    "linear-gradient(180deg, rgba(18,18,18,0.98), rgba(10,10,10,0.98))",
                boxShadow:
                    "0 18px 60px rgba(0,0,0,0.65), 0 0 0 1px rgba(255,107,0,0.08) inset",
                color: "rgba(255,255,255,0.92)",
            };
        }

        // Light
        return {
            borderRadius: 2,
            overflow: "hidden",
            border: "1px solid rgba(255,107,0,0.18)",
            background:
                "radial-gradient(900px 320px at 15% 0%, rgba(255,107,0,0.16), transparent 60%)," +
                "radial-gradient(700px 260px at 85% 10%, rgba(124,77,255,0.14), transparent 55%)," +
                "linear-gradient(180deg, rgba(255,255,255,0.98), rgba(248,248,248,0.98))",
            boxShadow: "0 14px 42px rgba(0,0,0,0.14)",
            color: "rgba(18,18,18,0.92)",
        };
    }, [isDark]);


    const [authOpen, setAuthOpen] = useState(false);
    const [authTab, setAuthTab] = useState(0);


    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="xs"
            fullWidth
            PaperProps={{ sx: paperSx }}
        >
            {/* مهم: نحدد الاتجاه داخل المودال */}
            <Box dir={dir}>
                {/* Header */}
                <Box
                    sx={{
                        px: 2.6,
                        pt: 2.3,
                        pb: 1.6,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        position: "relative",
                        overflow: "hidden",

                        // خلفية هيدر خفيفة حسب المود
                        background: isDark
                            ? "linear-gradient(180deg, rgba(255,107,0,0.12), rgba(0,0,0,0))"
                            : "linear-gradient(180deg, rgba(255,107,0,0.10), rgba(255,255,255,0))",

                        // خط فاصل ناعم
                        borderBottom: isDark
                            ? "1px solid rgba(255,255,255,0.08)"
                            : "1px solid rgba(0,0,0,0.06)",
                    }}
                >
                    {/* Glow / Accent */}
                    <Box
                        sx={{
                            position: "absolute",
                            inset: 0,
                            pointerEvents: "none",
                            background: isDark
                                ? "radial-gradient(600px 120px at 20% 0%, rgba(255,107,0,0.22), transparent 60%)"
                                : "radial-gradient(600px 120px at 20% 0%, rgba(255,107,0,0.16), transparent 60%)",
                            opacity: 0.9,
                        }}
                    />

                    {/* Title + subtitle */}
                    <Box sx={{ position: "relative" }}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            {/* Badge صغيرة */}
                            <Box
                                sx={{
                                    width: 10,
                                    height: 10,
                                    borderRadius: 999,
                                    background:
                                        "linear-gradient(180deg, rgba(255,107,0,1), rgba(124,77,255,1))",
                                    boxShadow: isDark
                                        ? "0 0 0 3px rgba(255,107,0,0.14)"
                                        : "0 0 0 3px rgba(255,107,0,0.10)",
                                    flexShrink: 0,
                                }}
                            />

                            <Typography
                                sx={{
                                    fontWeight: 950,
                                    letterSpacing: 0.4,
                                    fontSize: 18,
                                    lineHeight: 1.1,
                                    color: isDark ? "rgba(255,255,255,0.92)" : "rgba(15,15,15,0.92)",
                                }}
                            >
                                {t("auth.title")}
                            </Typography>
                        </Box>

                        <Typography
                            sx={{
                                mt: 0.5,
                                opacity: isDark ? 0.72 : 0.65,
                                fontSize: 12.5,
                                lineHeight: 1.35,
                                color: isDark ? "rgba(255,255,255,0.75)" : "rgba(0,0,0,0.62)",
                            }}
                        >
                            {t("auth.subtitle")}
                        </Typography>
                    </Box>

                    {/* Close button */}
                    <IconButton
                        onClick={onClose}
                        sx={{
                            position: "relative",
                            borderRadius: 3,
                            width: 38,
                            height: 38,
                            color: isDark ? "rgba(255,255,255,0.8)" : "rgba(0,0,0,0.65)",
                            background: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.04)",
                            border: isDark
                                ? "1px solid rgba(255,255,255,0.10)"
                                : "1px solid rgba(0,0,0,0.08)",
                            "&:hover": {
                                background: isDark ? "rgba(255,107,0,0.12)" : "rgba(255,107,0,0.10)",
                                borderColor: "rgba(255,107,0,0.25)",
                            },
                        }}
                    >
                        <CloseIcon fontSize="small" />
                    </IconButton>
                </Box>


                {/* Tabs */}
                <Tabs
                    value={tab}
                    onChange={(e, v) => setTab(v)}
                    variant="fullWidth"
                    sx={{
                        px: 1.2,
                        "& .MuiTab-root": {
                            textTransform: "none",
                            fontWeight: 900,
                            minHeight: 44,
                            color: isDark ? "rgba(255,255,255,0.65)" : "rgba(0,0,0,0.55)",
                        },
                        "& .MuiTab-root.Mui-selected": { color: "rgb(255,107,0)" },
                        "& .MuiTabs-indicator": {
                            height: 3,
                            borderRadius: 2,
                            background:
                                "linear-gradient(90deg, rgba(255,107,0,1), rgba(124,77,255,1))",
                        },
                    }}
                >
                    <Tab label={t("auth.login")} />
                    <Tab label={t("auth.register")} />
                </Tabs>

                <DialogContent sx={{ pt: 2.2 }}>
                    {/* Chips */}
                    <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: "wrap" }}>
                        <Chip
                            size="small"
                            label={t("auth.chips.fast")}
                            sx={{
                                color: isDark ? "rgba(255,255,255,0.85)" : "rgba(0,0,0,0.75)",
                                bgcolor: "rgba(255,107,0,0.12)",
                                border: "1px solid rgba(255,107,0,0.22)",
                            }}
                        />
                        <Chip
                            size="small"
                            label={t("auth.chips.vibe")}
                            sx={{
                                color: isDark ? "rgba(255,255,255,0.85)" : "rgba(0,0,0,0.75)",
                                bgcolor: "rgba(124,77,255,0.12)",
                                border: "1px solid rgba(124,77,255,0.22)",
                            }}
                        />
                        <Chip
                            size="small"
                            label={t("auth.chips.secure")}
                            sx={{
                                color: isDark ? "rgba(255,255,255,0.85)" : "rgba(0,0,0,0.75)",
                                bgcolor: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.04)",
                                border: isDark
                                    ? "1px solid rgba(255,255,255,0.12)"
                                    : "1px solid rgba(0,0,0,0.10)",
                            }}
                        />
                    </Stack>

                    {/* Google Button (UI only) */}



                    {tab === 0 ? (
                        <LoginForm />
                    ) : (
                        <RegisterForm />
                    )}
                </DialogContent>
            </Box>
            <AuthModal
                open={authOpen}
                onClose={() => setAuthOpen(false)}
                initialTab={authTab}
            />
        </Dialog>
    );
}
