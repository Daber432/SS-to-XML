export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  return res.status(501).json({
    error: "Image segmentation is not implemented in V1.",
    feature: "segmentation",
    message: "This endpoint is reserved for the real segmentation pipeline. No simulated masks or objects are returned."
  });
}
