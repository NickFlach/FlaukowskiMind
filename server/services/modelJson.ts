/**
 * Parse a model reply that is meant to be a JSON object. Some models wrap
 * the object in a Markdown code fence or add a line of prose around it even
 * in JSON mode, so take the outermost {...} when a plain parse fails.
 */
export function parseModelJson(text: string | null | undefined): any {
  const raw = (text ?? "").trim() || "{}";
  try {
    return JSON.parse(raw);
  } catch (err) {
    const start = raw.indexOf("{");
    const end = raw.lastIndexOf("}");
    if (start >= 0 && end > start) return JSON.parse(raw.slice(start, end + 1));
    throw err;
  }
}
