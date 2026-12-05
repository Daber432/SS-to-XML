import { generateXml } from "../../lib/xml-generator.js";

export default async (request) => {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: {
        "Allow": "POST",
        "Content-Type": "application/json; charset=utf-8"
      }
    });
  }

  try {
    const body = await request.json();
    if (!body || !Array.isArray(body.layers)) {
      return new Response(JSON.stringify({ error: "layers must be an array" }), {
        status: 400,
        headers: { "Content-Type": "application/json; charset=utf-8" }
      });
    }
    if (body.layers.length > 200) {
      return new Response(JSON.stringify({ error: "Maximum 200 text layers per project" }), {
        status: 413,
        headers: { "Content-Type": "application/json; charset=utf-8" }
      });
    }

    const xml = generateXml(body);
    return new Response(xml, {
      status: 200,
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Content-Disposition": 'attachment; filename="ss-to-xml-project.xml"',
        "Cache-Control": "no-store"
      }
    });
  } catch (error) {
    console.error("XML generation failed:", error);
    return new Response(JSON.stringify({ error: "XML generation failed" }), {
      status: 500,
      headers: { "Content-Type": "application/json; charset=utf-8" }
    });
  }
};
