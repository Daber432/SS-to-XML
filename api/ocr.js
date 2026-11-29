export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  return res.status(501).json({
    error: "OCR is not implemented in V1.",
    feature: "ocr",
    message: "This endpoint is reserved for the real OCR pipeline. No placeholder text or simulated detection is returned."
  });
}
