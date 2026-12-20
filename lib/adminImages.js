// Shared image rules. They match the limits in 03_storage.sql.

export const BUCKET = "breed-images";
export const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
export const MAX_IMAGES_PER_BREED = 12;

export const ACCEPTED_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

// Returns an error message, or "" when the file is fine
export function validateImageFile(file) {
  if (!ACCEPTED_TYPES[file.type]) {
    return `${file.name}: only JPG, PNG and WebP images are allowed.`;
  }
  if (file.size > MAX_FILE_BYTES) {
    return `${file.name}: the file is larger than 5 MB.`;
  }
  if (file.size === 0) {
    return `${file.name}: the file is empty.`;
  }
  return "";
}

// "<breed id>/<random id>.jpg"  (one folder per breed)
export function buildStoragePath(breedId, file) {
  return `${breedId}/${crypto.randomUUID()}.${ACCEPTED_TYPES[file.type]}`;
}