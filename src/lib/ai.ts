import { createGoogleGenerativeAI } from "@ai-sdk/google";

export function getAIModel() {
  const apiKey =
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_API_KEY ||
    process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY environment variable is not set",
    );
  }

  const google = createGoogleGenerativeAI({ apiKey });
  return google("gemini-3-flash-preview");
}
