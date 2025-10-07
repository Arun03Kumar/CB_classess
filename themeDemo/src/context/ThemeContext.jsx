import { createContext, useContext, useState, useEffect } from "react";

const COLORS = {
  blue: {
    name: "Blue",
    primary: "#3b82f6",
    hover: "#2563eb",
  },
  purple: {
    name: "Purple",
    primary: "#8b5cf6",
    hover: "#7c3aed",
  },
  green: {
    name: "Green",
    primary: "#10b981",
    hover: "#059669",
  },
};

const THEMES = {
  light: {
    background: "#ffffff",
    cardBackground: "#f8fafc",
    text: "#1e293b",
    border: "#e2e8f0",
  },
  dark: {
    background: "#0f172a",
    cardBackground: "#1e293b",
    text: "#f1f5f9",
    border: "#475569",
  },
};

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentColor, setCurrentColor] = useState("blue");

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const changeColor = (colorName) => {
    setCurrentColor(colorName);
  };

  const currentTheme = isDarkMode ? THEMES.dark : THEMES.light;
  const currentColorData = COLORS[currentColor];

  useEffect(() => {
    const root = document.documentElement;

    root.style.setProperty("--bg-color", currentTheme.background);
    root.style.setProperty("--card-bg-color", currentTheme.cardBackground);
    root.style.setProperty("--text-color", currentTheme.text);
    root.style.setProperty("--border-color", currentTheme.border);

    root.style.setProperty("--primary-color", currentColorData.primary);
    root.style.setProperty("--primary-hover", currentColorData.hover);
  }, [isDarkMode, currentColor, currentTheme, currentColorData]);

  const themeValue = {
    isDarkMode,
    currentColor,
    colors: COLORS,
    toggleDarkMode,
    changeColor,
  };

  return (
    <ThemeContext.Provider value={themeValue}>{children}</ThemeContext.Provider>
  );
};

export default ThemeContext;
