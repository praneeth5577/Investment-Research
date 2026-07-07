import { ChatOpenAI } from "@langchain/openai";

export interface LLMOptions {
  openaiKey?: string;
  geminiKey?: string;
  preferOpenAI?: boolean;
}

export function getLLM(options: LLMOptions = {}) {
  const { openaiKey, geminiKey, preferOpenAI } = options;

  // 1. Check provided keys
  if (openaiKey && (preferOpenAI || !geminiKey)) {
    return new ChatOpenAI({
      openAIApiKey: openaiKey,
      modelName: "gpt-4o",
      temperature: 0.2,
    });
  }

  if (geminiKey) {
    return new ChatOpenAI({
      apiKey: geminiKey,
      configuration: {
        baseURL: "https://generativelanguage.googleapis.com/v1beta/openai",
      },
      modelName: "gemini-2.5-flash",
      temperature: 0.2,
    });
  }

  // 2. Check process.env variables
  const envOpenAI = process.env.OPENAI_API_KEY;
  const envGemini = process.env.GEMINI_API_KEY;

  if (envOpenAI && (preferOpenAI || !envGemini)) {
    return new ChatOpenAI({
      openAIApiKey: envOpenAI,
      modelName: "gpt-4o",
      temperature: 0.2,
    });
  }

  if (envGemini) {
    return new ChatOpenAI({
      apiKey: envGemini,
      configuration: {
        baseURL: "https://generativelanguage.googleapis.com/v1beta/openai",
      },
      modelName: "gemini-2.5-flash",
      temperature: 0.2,
    });
  }

  // 3. If no key is configured, we will raise an error that will trigger the fallback path
  throw new Error("No API key available. Running in demo mode.");
}
