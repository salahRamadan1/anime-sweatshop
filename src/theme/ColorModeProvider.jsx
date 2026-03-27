import React, { createContext, useMemo, useState, useEffect } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { getDesignTokens } from "./theme";
import "../i18n"; // تأكد i18n اتعمل init
import { CacheProvider } from "@emotion/react";
import { createEmotionCache } from "./rtlCache";

export const ColorModeContext = createContext({ toggleColorMode: () => { } });

export default function ColorModeProvider({ children, lang }) {
    const savedMode = localStorage.getItem("mode") || "dark"; // ✅ Dark-first
    const [mode, setMode] = useState(savedMode);

    const direction = lang === "ar" ? "rtl" : "ltr";

    useEffect(() => {
        document.documentElement.dir = direction;
        document.documentElement.lang = lang;
    }, [direction, lang]);

    const colorMode = useMemo(
        () => ({
            mode,
            toggleColorMode: () => {
                setMode((prev) => {
                    const next = prev === "dark" ? "light" : "dark";
                    localStorage.setItem("mode", next);
                    return next;
                });
            },
        }),
        [mode]
    );

    const theme = useMemo(() => getDesignTokens(mode, direction), [mode, direction]);
    const cache = useMemo(() => createEmotionCache(direction), [direction]);

    return (
        <ColorModeContext.Provider value={colorMode}>
            <CacheProvider value={cache}>
                <ThemeProvider theme={theme}>
                    <CssBaseline />
                    {children}
                </ThemeProvider>
            </CacheProvider>
        </ColorModeContext.Provider>
    );
}
