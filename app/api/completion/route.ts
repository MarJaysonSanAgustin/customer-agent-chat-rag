import { DEFAULT_MODEL } from "@/constants/llm-models";
import { ChatOllama } from "@langchain/ollama";
import { LangChainAdapter } from "ai";

const OLLAMA_HOST = process.env.OLLAMA_HOST || "http://localhost:11434";

export const maxDuration = 60;

export async function POST(req: Request) {
  const { prompt } = await req.json();

  const llm = new ChatOllama({
    temperature: 0,
    maxRetries: 2,
    baseUrl: OLLAMA_HOST,
    model: DEFAULT_MODEL,
    streaming: true,
  });

  const stream = await llm.stream(prompt);

  return LangChainAdapter.toDataStreamResponse(stream);
}
