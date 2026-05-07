import { useEffect, useState } from "react";
import { getIsDark, subscribeTheme, toggleTheme } from "./theme";

export function useTheme() {
  const [isDark, setIsDark] = useState(getIsDark());

  useEffect(() => subscribeTheme(setIsDark), []);

  return {
    isDark,
    toggle: toggleTheme,
  };
}