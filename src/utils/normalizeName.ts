
export const normalizeName = (name: string): string => {
  return name
    .replace(/\.[^.]+$/, "") // Remove file extension if present
    .replace(/[_-]+/g, " ")   // Replace underscores and hyphens
    .replace(/\s+/g, " ")    // Normalize multiple spaces
    .trim()
    .toLowerCase();
};
