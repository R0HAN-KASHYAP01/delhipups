// How many breeds each "page" of results holds
export const PAGE_SIZE = 12;
const MAX_PAGE = 50;
export const DEFAULT_SORT = "az";

export const SORT_OPTIONS = [
  { value: "az", label: "A–Z" },
  { value: "za", label: "Z–A" },
  { value: "popular", label: "Popular" },
];

export const SIZE_OPTIONS = [
  { value: "small", label: "Small" },
  { value: "medium", label: "Medium" },
  { value: "large", label: "Large" },
];

export const LEVEL_OPTIONS = [
  { value: "low", label: "Low" },
  { value: "moderate", label: "Moderate" },
  { value: "high", label: "High" },
];

const COAT_TYPES = ["short", "medium", "long", "curly", "wire", "hairless"];

// The filter dropdowns, in the order they appear
export const FILTER_FIELDS = [
  { key: "size", label: "Size" },
  { key: "energy", label: "Activity level" },
  { key: "coat", label: "Coat type" },
  { key: "grooming", label: "Grooming needs" },
  { key: "temperament", label: "Temperament" },
];

export function toLabel(value) {
  return value ? value.charAt(0).toUpperCase() + value.slice(1) : "";
}

// Cats don't get the "wire" coat option
export function getCoatOptions(animalType) {
  const types =
    animalType === "cat" ? COAT_TYPES.filter((type) => type !== "wire") : COAT_TYPES;
  return types.map((value) => ({ value, label: toLabel(value) }));
}

// All dropdown options for one animal type
export function getFilterOptions(animalType, temperaments = []) {
  return {
    size: SIZE_OPTIONS,
    energy: LEVEL_OPTIONS,
    grooming: LEVEL_OPTIONS,
    coat: getCoatOptions(animalType),
    temperament: temperaments.map((value) => ({ value, label: toLabel(value) })),
  };
}

function first(value) {
  return Array.isArray(value) ? value[0] : value;
}

// Accept a value only if it is one of the allowed options
function pick(value, options) {
  const text = String(first(value) ?? "").toLowerCase();
  return options.some((option) => option.value === text) ? text : "";
}

// Turns the raw URL parameters into a safe, validated filters object
export function parseFilters(params = {}, animalType = "dog") {
  const q = String(first(params.q) ?? "").trim().slice(0, 100);

  const temperamentRaw = String(first(params.temperament) ?? "")
    .trim()
    .toLowerCase()
    .slice(0, 40);
  const temperament = /^[a-z0-9][a-z0-9 -]*$/.test(temperamentRaw)
    ? temperamentRaw
    : "";

  const pageNumber = parseInt(first(params.page), 10);

  return {
    q,
    size: pick(params.size, SIZE_OPTIONS),
    energy: pick(params.energy, LEVEL_OPTIONS),
    grooming: pick(params.grooming, LEVEL_OPTIONS),
    coat: pick(params.coat, getCoatOptions(animalType)),
    temperament,
    sort: pick(params.sort, SORT_OPTIONS) || DEFAULT_SORT,
    page: Number.isFinite(pageNumber)
      ? Math.min(Math.max(pageNumber, 1), MAX_PAGE)
      : 1,
  };
}

// Turns a filters object back into a URL query string (without the "?")
export function buildQueryString(filters) {
  const params = new URLSearchParams();

  if (filters.q) params.set("q", filters.q);
  ["size", "energy", "grooming", "coat", "temperament"].forEach((key) => {
    if (filters[key]) params.set(key, filters[key]);
  });
  if (filters.sort && filters.sort !== DEFAULT_SORT) {
    params.set("sort", filters.sort);
  }
  if (filters.page && filters.page > 1) {
    params.set("page", String(filters.page));
  }

  return params.toString();
}

export function hasActiveFilters(filters) {
  return Boolean(
    filters.q ||
      filters.size ||
      filters.energy ||
      filters.grooming ||
      filters.coat ||
      filters.temperament
  );
}