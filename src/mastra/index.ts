import { Mastra } from "@mastra/core";
import { localAgent } from "./agents/agent";

export const mastra = new Mastra({
  agents: { localAgent },
});
