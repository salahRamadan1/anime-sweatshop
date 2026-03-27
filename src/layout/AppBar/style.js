export const iconBtn = (theme) => ({
  borderRadius: 999,
  width: { xs: 32, sm: 36, md: 38 },
  height: { xs: 32, sm: 36, md: 38 },
  p: 0,
  border:
    theme.palette.mode === "dark"
      ? "1px solid rgba(255,255,255,0.10)"
      : "1px solid rgba(0,0,0,0.10)",
  background:
    theme.palette.mode === "dark"
      ? "rgba(255,255,255,0.03)"
      : "rgba(255,255,255,0.55)",
  backdropFilter: "blur(10px)",
  WebkitBackdropFilter: "blur(10px)",
  "&:hover": {
    background:
      theme.palette.mode === "dark"
        ? "rgba(255,255,255,0.06)"
        : "rgba(255,255,255,0.75)",
  },
});

export const barShell = (theme) => ({
  overflow: "visible",
  borderRadius: 6,
  border: "1px solid rgba(255,255,255,0.10)",
  background:
    theme.palette.mode === "dark"
      ? "rgba(10,12,16,0.55)"
      : "rgba(255,255,255,0.70)",
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  boxShadow:
    theme.palette.mode === "dark"
      ? "0 18px 60px rgba(0,0,0,0.55)"
      : "0 18px 60px rgba(0,0,0,0.12)",
  px: { xs: 1.3, sm: 2 },
  py: 2,
  display: "flex",
  alignItems: "center",
  gap: 1.2,
});
