/**
 * Reserved for the real image preprocessing and segmentation pipeline.
 * Intentionally contains no fake detections.
 */
export function validateImageMetadata(file) {
  if (!file) throw new Error("No image selected");
  const allowed = ["image/png", "image/jpeg", "image/webp"];
  if (!allowed.includes(file.type)) throw new Error("Use PNG, JPG, or WebP.");
  return { name: file.name, type: file.type, size: file.size };
}
