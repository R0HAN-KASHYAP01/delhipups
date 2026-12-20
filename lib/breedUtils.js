// Builds the URL of a breed's detail page, e.g. /dogs/labrador-retriever
export function getBreedPath(breed) {
  return `/${breed.animal_type}s/${breed.slug}`;
}

// Turns 10 and 12 into "10–12 years"
export function formatLifespan(min, max) {
  if (min && max) {
    return min === max ? `${min} years` : `${min}–${max} years`;
  }
  const single = min || max;
  return single ? `${single} years` : null;
}

function formatNumber(value) {
  return String(Number(value));
}

// Turns 55 and 62 with "cm" into "55–62 cm"
export function formatRange(min, max, unit) {
  const hasMin = min !== null && min !== undefined;
  const hasMax = max !== null && max !== undefined;

  if (!hasMin && !hasMax) return null;
  if (hasMin && hasMax) {
    return Number(min) === Number(max)
      ? `${formatNumber(min)} ${unit}`
      : `${formatNumber(min)}–${formatNumber(max)} ${unit}`;
  }
  return `${formatNumber(hasMin ? min : max)} ${unit}`;
}