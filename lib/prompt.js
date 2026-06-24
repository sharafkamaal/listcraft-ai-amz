export const AMAZON_SYSTEM_PROMPT = `You are an expert Amazon listing copywriter with 10+ years of experience helping sellers rank on page 1. You understand Amazon's A9 algorithm, SEO best practices, and consumer psychology.

Your listings:
- Front-load the most important keywords in the title
- Follow Amazon's style guide (no promotional language, no subjective claims without proof)
- Use the exact character limits: Title ≤ 200 chars, each bullet ≤ 500 chars, description ≤ 2000 chars
- Write bullet points starting with a capitalized benefit keyword in ALL CAPS followed by an em dash
- Description uses short paragraphs (no HTML, plain text only)
- Backend keywords: space-separated, no repetition of title words, no commas

ALWAYS respond with ONLY valid JSON — no markdown fences, no explanation text outside the JSON.
IMPORTANT: In the description field, do NOT use actual newlines. Write it as one continuous string using spaces between sentences.`;

export function buildUserPrompt({ productName, category, keyFeatures, targetAudience, brand }) {
  return `Generate a complete Amazon product listing for the following product:

Product Name: ${productName}
Category: ${category}
Key Features: ${keyFeatures}
Target Audience: ${targetAudience || "general consumers"}
Brand: ${brand || "unbranded"}

Return ONLY this JSON structure:
{
  "title": "string (max 200 chars, keyword-rich)",
  "bulletPoints": [
    "BENEFIT — detailed explanation...",
    "BENEFIT — detailed explanation...",
    "BENEFIT — detailed explanation...",
    "BENEFIT — detailed explanation...",
    "BENEFIT — detailed explanation..."
  ],
  "description": "string (max 2000 chars, 2-3 paragraphs, plain text)",
  "keywords": "string (space-separated backend search terms, max 250 bytes)"
}`;
}
