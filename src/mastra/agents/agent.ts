import { Agent } from "@mastra/core/agent";
import { createOllama } from "ollama-ai-provider";
import { calculateTool, getCurrentTimeTool } from "../tools/tools";

// Connect to the locally running Ollama instance.
// Override OLLAMA_BASE_URL in .env if Ollama runs on a non-default address.
const ollama = createOllama({
  baseURL: process.env.OLLAMA_BASE_URL ?? "http://localhost:11434/api",
});

// llama3.2:3b — a 3-billion-parameter model (~2 GB on disk) that fits
// comfortably on a laptop with 8 GB RAM. It has strong instruction-following
// and tool-use capabilities, making it an ideal choice for local AI agents.
const model = ollama("llama3.2:3b");

export const localAgent = new Agent({
  id: "local-ollama-agent",
  name: "Local Ollama Agent",
  instructions: `You are a helpful, concise AI assistant running entirely on the user's machine via Ollama.
You have access to the following tools:
- get-current-time: use it whenever the user asks about the current time or date.
- calculate: use it for arithmetic expressions instead of computing them yourself.

Always prefer using a tool when it is relevant. Be precise and to the point in your answers.`,
  model,
  tools: {
    getCurrentTimeTool,
    calculateTool,
  },
});
