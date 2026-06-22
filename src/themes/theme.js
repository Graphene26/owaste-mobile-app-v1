import { Dimensions } from "react-native";

// -------------------- THEME (Nuansa Hijau O'Waste) --------------------
export const palette = {
  green: "#0F5A4A", // hijau utama (gelap)
  leaf: "#4CAF50", // aksen daun
  mint: "#A5D6A7", // hijau muda lembut
  cream: "#FFFFFF", // putih untuk kontras
  ink: "#0F2A24", // teks gelap
  line: "#E6F2E6", // garis halus
  lightGreen: "#E8F5E9",
  accent: "#8BC34A",
  darkGreen: "#0A3A2F",
};

export const { width: screenWidth, height: screenHeight } =
  Dimensions.get("window");

export const theme = {
  ...(globalThis.__PAPER_DEFAULT_THEME__ || {}),
  dark: false,
  roundness: 18,
  colors: {
    ...((globalThis.__PAPER_DEFAULT_THEME__ || {}).colors || {}),
    primary: palette.leaf,
    secondary: palette.green,
    background: "#F4FBF5",
    surface: "#FFFFFF",
    text: palette.ink,
    outline: palette.line,
    error: "#B00020",
    success: palette.leaf,
  },
};
