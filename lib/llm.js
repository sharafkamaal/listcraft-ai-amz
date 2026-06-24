import { z } from "zod";
import { AMAZON_SYSTEM_PROMPT, buildUserPrompt } from "./prompt.js";

const GROQ_MODEL = "llama-3.3-70b-versatile"; // fast + high quality on Groq

const ListingSchema = z.object({
  title: z.string().max(200),
  bulletPoints: z.array(z.string()).length(5),
  description: z.string().max(2000),
  keywords: z.string().max(500),
});

export async function generateListing(input) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        max_tokens: 2048,
        temperature: 0.7,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: AMAZON_SYSTEM_PROMPT },
          { role: "user", content: buildUserPrompt(input) },
        ],
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`Groq error ${response.status}: ${err}`);
    }

    const data = await response.json();
    const raw = data.choices?.[0]?.message?.content ?? "";
    console.log("[llm] raw response:", JSON.stringify(raw).slice(0, 500));

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (e) {
      throw new Error("Failed to parse listing: " + e.message);
    }

    const validated = ListingSchema.parse(parsed);

    const usage = data.usage ?? {};
    return {
      output: validated,
      tokensUsed: (usage.prompt_tokens ?? 0) + (usage.completion_tokens ?? 0),
      costEstimate: 0,
      model: GROQ_MODEL,
    };
  } catch (err) {
    if (err.name === "AbortError") throw new Error("Request timed out. Please try again.");
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}
