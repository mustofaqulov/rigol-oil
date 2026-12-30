import type { Translator } from "./i18n/core";
type SpecificationProduct = {
  name: string;
  description: string;
  viscosity: string;
  formulation: string;
  volume: string;
  type: string;
  standards: string[];
  features: string[];
  source: string;
  sourceDate?: string;
};
export function buildSpecificationText(
  p: SpecificationProduct,
  t: Translator,
): string {
  return [
    `RIGOL OIL — ${t("MAHSULOT MA’LUMOTI")}`,
    "",
    t(p.name),
    "",
    `${t("Tavsif")}: ${t(p.description)}`,
    `${t("Qovushqoqlik")}: ${p.viscosity}`,
    `${t("Tarkib")}: ${t(p.formulation)}`,
    `${t("Qadoq")}: ${p.volume}`,
    `${t("Qo‘llanish")}: ${t(p.type === "diesel" ? "Dizel texnikasi" : "Yengil avtomobillar")}`,
    "",
    `${t("Standartlar (manbaga ko‘ra)")}:`,
    ...p.standards,
    "",
    `${t("Xususiyatlar")}:`,
    ...p.features.map((f) => t(f)),
    "",
    `${t("Manba")}: ${t(p.source)}`,
    ...(p.sourceDate ? [`${t("O‘rganilgan sana")}: ${p.sourceDate}`] : []),
    "",
    t(
      "Bu mahsulot ma’lumoti. Rasmiy TDS yoki sertifikat emas. Texnika qo‘llanmasidagi talablarni tekshiring.",
    ),
  ].join("\n");
}
