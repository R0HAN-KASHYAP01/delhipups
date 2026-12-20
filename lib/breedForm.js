// Shared by the admin form (browser) and the save actions (server).
// Option values match the CHECK constraints in 01_schema.sql exactly.

export const ANIMAL_TYPES = [
  { value: "dog", label: "Dog" },
  { value: "cat", label: "Cat" },
];

export const SIZES = [
  { value: "small", label: "Small" },
  { value: "medium", label: "Medium" },
  { value: "large", label: "Large" },
];

export const LEVELS = [
  { value: "low", label: "Low" },
  { value: "moderate", label: "Moderate" },
  { value: "high", label: "High" },
];

export const COAT_TYPES = [
  { value: "short", label: "Short" },
  { value: "medium", label: "Medium" },
  { value: "long", label: "Long" },
  { value: "curly", label: "Curly" },
  { value: "wire", label: "Wire" },
  { value: "hairless", label: "Hairless" },
];

export const EMPTY_BREED = {
  animal_type: "dog",
  name: "",
  slug: "",
  short_description: "",
  full_description: "",
  origin: "",
  history: "",
  size: "",
  height_min_cm: "",
  height_max_cm: "",
  weight_min_kg: "",
  weight_max_kg: "",
  lifespan_min_years: "",
  lifespan_max_years: "",
  temperament: [],
  energy_level: "",
  grooming_needs: "",
  exercise_requirements: "",
  trainability: "",
  coat_type: "",
  shedding_level: "",
  apartment_suitability: "",
  family_friendliness: "",
  health_info: "",
  faqs: [],
  is_featured: false,
  is_published: false,
};

const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// "Golden Retriever" -> "golden-retriever"
export function slugify(text) {
  return String(text ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
}

// Database row -> form values (nulls become empty strings)
export function breedToFormValues(row) {
  const str = (v) => (v === null || v === undefined ? "" : String(v));

  return {
    animal_type: row.animal_type,
    name: row.name,
    slug: row.slug,
    short_description: str(row.short_description),
    full_description: str(row.full_description),
    origin: str(row.origin),
    history: str(row.history),
    size: str(row.size),
    height_min_cm: str(row.height_min_cm),
    height_max_cm: str(row.height_max_cm),
    weight_min_kg: str(row.weight_min_kg),
    weight_max_kg: str(row.weight_max_kg),
    lifespan_min_years: str(row.lifespan_min_years),
    lifespan_max_years: str(row.lifespan_max_years),
    temperament: Array.isArray(row.temperament) ? row.temperament : [],
    energy_level: str(row.energy_level),
    grooming_needs: str(row.grooming_needs),
    exercise_requirements: str(row.exercise_requirements),
    trainability: str(row.trainability),
    coat_type: str(row.coat_type),
    shedding_level: str(row.shedding_level),
    apartment_suitability: str(row.apartment_suitability),
    family_friendliness: str(row.family_friendliness),
    health_info: str(row.health_info),
    faqs: Array.isArray(row.faqs)
      ? row.faqs.map((f) => ({
          question: str(f?.question),
          answer: str(f?.answer),
        }))
      : [],
    is_featured: Boolean(row.is_featured),
    is_published: Boolean(row.is_published),
  };
}

const clean = (value) => String(value ?? "").trim();
const isOption = (options, value) => options.some((o) => o.value === value);

// Checks the raw form values. Returns the clean database-ready `values`
// and an `errors` object keyed by field name (empty when everything is valid).
export function validateBreedInput(input = {}) {
  const errors = {};
  const values = {};

  function requiredChoice(key, options, label) {
    const value = clean(input[key]);
    if (!isOption(options, value)) errors[key] = `Choose ${label}.`;
    values[key] = value;
  }

  function optionalChoice(key, options, label) {
    const value = clean(input[key]);
    if (value && !isOption(options, value)) errors[key] = `Choose a valid ${label}.`;
    values[key] = value || null;
  }

  function optionalText(key, max, label) {
    const value = clean(input[key]);
    if (value.length > max) {
      errors[key] = `${label} must be ${max} characters or fewer.`;
    }
    values[key] = value || null;
  }

  function decimal(key, label) {
    const raw = clean(input[key]);
    if (!raw) return (values[key] = null);
    const n = Number(raw);
    if (!Number.isFinite(n) || n <= 0 || n > 9999.9) {
      errors[key] = `${label} must be a number above 0.`;
      return (values[key] = null);
    }
    return (values[key] = Math.round(n * 10) / 10);
  }

  function years(key, label) {
    const raw = clean(input[key]);
    if (!raw) return (values[key] = null);
    const n = Number(raw);
    if (!Number.isInteger(n) || n < 1 || n > 100) {
      errors[key] = `${label} must be a whole number from 1 to 100.`;
      return (values[key] = null);
    }
    return (values[key] = n);
  }

  function checkRange(minKey, maxKey) {
    const min = values[minKey];
    const max = values[maxKey];
    if (min !== null && max !== null && max < min && !errors[maxKey]) {
      errors[maxKey] = "Maximum cannot be lower than the minimum.";
    }
  }

  // --- Basics ---
  requiredChoice("animal_type", ANIMAL_TYPES, "dog or cat");

  const name = clean(input.name);
  if (name.length < 2 || name.length > 100) {
    errors.name = "Name must be 2 to 100 characters.";
  }
  values.name = name;

  const slug = clean(input.slug).toLowerCase();
  if (!slug) {
    errors.slug = "Slug is required.";
  } else if (slug.length > 100 || !SLUG_PATTERN.test(slug)) {
    errors.slug =
      "Use lowercase letters, numbers and single hyphens, e.g. golden-retriever.";
  }
  values.slug = slug;

  const shortDescription = clean(input.short_description);
  if (shortDescription.length < 10 || shortDescription.length > 300) {
    errors.short_description = "Short description must be 10 to 300 characters.";
  }
  values.short_description = shortDescription;

  optionalText("full_description", 10000, "Full description");
  optionalText("origin", 200, "Origin");
  optionalText("history", 10000, "History");

  // --- Size and lifespan ---
  requiredChoice("size", SIZES, "a size");
  decimal("height_min_cm", "Minimum height");
  decimal("height_max_cm", "Maximum height");
  decimal("weight_min_kg", "Minimum weight");
  decimal("weight_max_kg", "Maximum weight");
  years("lifespan_min_years", "Minimum lifespan");
  years("lifespan_max_years", "Maximum lifespan");
  checkRange("height_min_cm", "height_max_cm");
  checkRange("weight_min_kg", "weight_max_kg");
  checkRange("lifespan_min_years", "lifespan_max_years");

  // --- Temperament: lowercase, unique, short words ---
  const traits = [];
  for (const item of Array.isArray(input.temperament) ? input.temperament : []) {
    const trait = clean(item).toLowerCase();
    if (!trait) continue;
    if (trait.length > 30) {
      errors.temperament = "Each temperament word must be 30 characters or fewer.";
    } else if (!traits.includes(trait)) {
      traits.push(trait);
    }
  }
  if (traits.length > 12) errors.temperament = "Use at most 12 temperament words.";
  values.temperament = traits;

  // --- Care and traits ---
  requiredChoice("energy_level", LEVELS, "an energy level");
  requiredChoice("grooming_needs", LEVELS, "a grooming level");
  requiredChoice("coat_type", COAT_TYPES, "a coat type");
  optionalChoice("trainability", LEVELS, "trainability level");
  optionalChoice("shedding_level", LEVELS, "shedding level");
  optionalChoice("apartment_suitability", LEVELS, "apartment suitability");
  optionalChoice("family_friendliness", LEVELS, "family friendliness level");
  optionalText("exercise_requirements", 2000, "Exercise requirements");
  optionalText("health_info", 5000, "Health information");

  // --- FAQs: fully empty rows are dropped, half-filled rows are an error ---
  const faqs = [];
  for (const item of Array.isArray(input.faqs) ? input.faqs : []) {
    const question = clean(item?.question);
    const answer = clean(item?.answer);
    if (!question && !answer) continue;
    if (!question || !answer) {
      errors.faqs = "Each FAQ needs both a question and an answer.";
    } else if (question.length > 200 || answer.length > 1000) {
      errors.faqs =
        "Questions can be up to 200 characters and answers up to 1000.";
    }
    faqs.push({ question, answer });
  }
  if (faqs.length > 20) errors.faqs = "Use at most 20 FAQs.";
  values.faqs = faqs;

  values.is_featured = Boolean(input.is_featured);
  values.is_published = Boolean(input.is_published);

  return { values, errors };
}