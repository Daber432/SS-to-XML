import { generateXml } from "../lib/xml-generator.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body = req.body && typeof req.body === "object" ? req.body : {};
    if (!Array.isArray(body.layers)) {
      return res.status(400).json({ error: "layers must be an array" });
    }
    if (body.layers.length > 200) {
      return res.status(413).json({ error: "Maximum 200 text layers per project" });
    }

    const xml = generateXml(body);
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Content-Disposition", 'attachment; filename="ss-to-xml-project.xml"');
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).send(xml);
  } catch (error) {
    console.error("XML generation failed:", error);
    return res.status(500).json({ error: "XML generation failed" });
  }
}
