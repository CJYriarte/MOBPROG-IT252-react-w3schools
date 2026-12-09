import { createContext, useContext, useEffect, useMemo, useReducer } from "react";

const STORAGE_KEY = "portfolio-theme";
const THEMES = ["dusk", "dawn"];

export const ThemeContext = createContext(null);

function themeReducer(state, action) {
  switch (action.type) {
    case "TOGGLE":
      return { theme: state.theme === "dusk" ? "dawn" : "dusk" };
    case "SET":
      return THEMES.includes(action.theme) ? { theme: action.theme } : state;
    default:
      return state;
  }
}

// Storage can throw (private windows, blocked cookies), so every access is wrapped.
function readStoredTheme() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return THEMES.includes(stored) ? stored : "dusk";
  } catch {
    return "dusk";
  }
}

export function ThemeProvider({ children }) {
  const [state, dispatch] = useReducer(themeReducer, undefined, () => ({ theme: readStoredTheme() }));

  // The theme is a data-theme attribute on <html>; global.css swaps the color tokens.
  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", state.theme === "dusk" ? "#120826" : "#f6efff");
    try {
      localStorage.setItem(STORAGE_KEY, state.theme);
    } catch {
      /* ignore: the theme still works for this visit */
    }
  }, [state.theme]);

  const value = useMemo(
    () => ({ theme: state.theme, toggle: () => dispatch({ type: "TOGGLE" }) }),
    [state.theme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
