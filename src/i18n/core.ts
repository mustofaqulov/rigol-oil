import { messages } from "./messages.ts";

export type Language = "uz" | "en" | "ru";
export type Theme = "light" | "dark";
export type Translator = (
  text: string,
  values?: Record<string, string | number>,
) => string;
export const isLanguage = (value: unknown): value is Language =>
  value === "uz" || value === "en" || value === "ru";
export const isTheme = (value: unknown): value is Theme =>
  value === "light" || value === "dark";
export function translate(
  language: Language,
  text: string,
  values: Record<string, string | number> = {},
): string {
  const translated =
    language === "uz"
      ? text
      : (messages[text]?.[language === "en" ? 0 : 1] ?? text);
  return translated.replace(/\{(\w+)\}/g, (match, key: string) =>
    String(values[key] ?? match),
  );
}
export function productCount(language: Language, count: number): string {
  if (language === "uz") return `${count} ta mahsulot`;
  if (language === "en")
    return `${count} ${count === 1 ? "product" : "products"}`;
  const plural = new Intl.PluralRules("ru").select(count);
  return `${count} ${plural === "one" ? "товар" : plural === "few" ? "товара" : "товаров"}`;
}
