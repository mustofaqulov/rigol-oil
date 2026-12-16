export type FilterableProduct = {
  name: string;
  type: string;
  viscosity: string;
  formulation: string;
  standards: string[];
  volume: string;
  series: string;
  searchTerms?: string[];
};
export type Filters = {
  query: string;
  type: string;
  viscosity: string;
  formulation: string;
};
export const emptyFilters: Filters = {
  query: "",
  type: "all",
  viscosity: "all",
  formulation: "all",
};
export function filterProducts<T extends FilterableProduct>(
  products: T[],
  filters: Filters,
): T[] {
  const terms = filters.query
    .trim()
    .toLocaleLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  return products.filter((p) => {
    const haystack = [
      p.name,
      p.viscosity,
      p.formulation,
      p.volume,
      p.series,
      ...p.standards,
      ...(p.searchTerms ?? []),
    ]
      .join(" ")
      .toLocaleLowerCase();
    return (
      (filters.type === "all" || p.type === filters.type) &&
      (filters.viscosity === "all" || p.viscosity === filters.viscosity) &&
      (filters.formulation === "all" ||
        p.formulation === filters.formulation) &&
      terms.every((term) => haystack.includes(term))
    );
  });
}
