import { createTheme } from "@mui/material/styles";
import { paletteA } from "./tokens";

export const getDesignTokens = (mode, direction = "ltr") => {
    const c = mode === "dark" ? paletteA.dark : paletteA.light;

    return createTheme({
        direction,
        palette: {
            mode,
            background: {
                default: c.base,
                paper: c.card,
            },
            primary: { main: c.primary },
            secondary: { main: c.secondary },
            text: {
                primary: c.text,
                secondary: c.mutedText,
            },
            divider: c.border,
        },
        shape: { borderRadius: 16 },
        typography: {
            fontFamily: `"Poppins","Cairo",system-ui,-apple-system,"Segoe UI",Arial`,
            h1: { fontWeight: 800 },
            h2: { fontWeight: 800 },
            h3: { fontWeight: 700 },
            button: { fontWeight: 700, textTransform: "none" },
        },
        components: {
            MuiButton: {
                styleOverrides: {
                    root: { borderRadius: 12 },
                },
            },
            MuiPaper: {
                styleOverrides: {
                    root: {
                        border: `1px solid ${c.border}`,
                    },
                },
            },
            MuiTooltip: {
                styleOverrides: {
                    tooltip: {
                        borderRadius: 12,
                        fontWeight: 700,
                    },
                },
            },
        },
    });
};
