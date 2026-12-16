import {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import {
  isLanguage,
  isTheme,
  productCount,
  translate,
  type Language,
  type Theme,
  type Translator,
} from "./core";

type Preferences = {
  language: Language;
  setLanguage: (value: Language) => void;
  theme: Theme;
  setTheme: (value: Theme) => void;
  t: Translator;
  countProducts: (count: number) => string;
};
const Context = createContext<Preferences | null>(null);
function stored(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Preferences still work when storage is unavailable. */
  }
}
export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = stored("rigol-language");
    return isLanguage(saved) ? saved : "uz";
  });
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = stored("rigol-theme");
    return isTheme(saved)
      ? saved
      : matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
  });
  useEffect(() => {
    document.documentElement.lang = language;
    save("rigol-language", language);
  }, [language]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#0d1b28" : "#102c46");
    save("rigol-theme", theme);
  }, [theme]);
  const value = useMemo<Preferences>(
    () => ({
      language,
      setLanguage,
      theme,
      setTheme,
      t: (text, values) => translate(language, text, values),
      countProducts: (count) => productCount(language, count),
    }),
    [language, theme],
  );
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function usePreferences() {
  const context = useContext(Context);
  if (!context) throw new Error("PreferencesProvider is missing");
  return context;
}
