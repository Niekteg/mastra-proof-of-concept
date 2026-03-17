# mastra-proof-of-concept

Proof of concept for the [Mastra AI](https://mastra.ai) framework, using a locally hosted [Ollama](https://ollama.com) model. Everything runs on your own machine – no cloud API keys required.

## Model

This project uses **[`llama3.2:3b`](https://ollama.com/library/llama3.2)** – a 3-billion-parameter model by Meta (~2 GB on disk). It is a great fit for local AI agents because:

- Lightweight enough to run on a laptop with **8 GB RAM**
- Excellent **instruction-following** and **tool-use** capabilities
- Fast responses even on CPU-only hardware

## Prerequisites

| Tool | Version |
|------|---------|
| [Node.js](https://nodejs.org) | 18 or later |
| [Ollama](https://ollama.com) | 0.5.0 or later |

## Setup

### 1. Install Ollama

Follow the instructions at <https://ollama.com> for your OS, then pull the model:

```bash
ollama pull llama3.2:3b
```

Verify Ollama is running (default address: `http://localhost:11434`):

```bash
ollama list
```

### 2. Clone and install dependencies

```bash
git clone https://github.com/Niekteg/mastra-proof-of-concept.git
cd mastra-proof-of-concept
npm install
```

### 3. Configure environment (optional)

Copy `.env.example` to `.env` and edit if Ollama runs on a non-default address:

```bash
cp .env.example .env
```

`.env.example`:

```env
# Ollama base URL (default: http://localhost:11434/api)
OLLAMA_BASE_URL=http://localhost:11434/api
```

### 4. Start the Mastra development server

```bash
npm run dev
```

This starts a local playground at <http://localhost:4111> where you can interact with the **Local Ollama Agent** directly in your browser.

## Project structure

```
src/
└── mastra/
    ├── index.ts          # Mastra entry point – registers agents
    ├── agents/
    │   └── agent.ts      # Local Ollama Agent definition (llama3.2:3b)
    └── tools/
        └── tools.ts      # Built-in tools available to the agent
```

## Available tools

| Tool | Description |
|------|-------------|
| `get-current-time` | Returns the current date/time for a given timezone |
| `calculate` | Evaluates a simple arithmetic expression |

## Tech stack

| Package | Purpose |
|---------|---------|
| [`@mastra/core`](https://www.npmjs.com/package/@mastra/core) | Agent framework core |
| [`mastra`](https://www.npmjs.com/package/mastra) | Dev server & CLI |
| [`ollama-ai-provider`](https://www.npmjs.com/package/ollama-ai-provider) | Vercel AI SDK provider for Ollama |
| [`zod`](https://zod.dev) | Schema validation for tool inputs/outputs |
