import { createTool } from "@mastra/core/tools";
import { z } from "zod";

export const getCurrentTimeTool = createTool({
  id: "get-current-time",
  description:
    "Returns the current date and time in the specified timezone. Use this tool when asked about the current time or date.",
  inputSchema: z.object({
    timezone: z
      .string()
      .optional()
      .default("Europe/Amsterdam")
      .describe(
        "IANA timezone name (e.g. UTC, Europe/Amsterdam, America/New_York). Defaults to Europe/Amsterdam."
      ),
  }),
  outputSchema: z.object({
    datetime: z.string().describe("Current date and time in ISO 8601 format"),
    timezone: z.string().describe("The timezone used for formatting"),
    formatted: z
      .string()
      .describe("Human-readable date and time string in the given timezone"),
  }),
  execute: async (inputData) => {
    const tz = inputData.timezone ?? "UTC";
    const now = new Date();
    return {
      datetime: now.toISOString(),
      timezone: tz,
      formatted: now.toLocaleString("en-US", {
        timeZone: tz,
        dateStyle: "full",
        timeStyle: "long",
      }),
    };
  },
});

export const calculateTool = createTool({
  id: "calculate",
  description:
    "Evaluates a simple arithmetic expression and returns the numeric result. Supports +, -, *, / and parentheses.",
  inputSchema: z.object({
    expression: z
      .string()
      .describe(
        "A safe arithmetic expression to evaluate, e.g. '(3 + 5) * 2'"
      ),
  }),
  outputSchema: z.object({
    result: z.number().describe("The numeric result of the expression"),
    expression: z.string().describe("The original expression that was evaluated"),
  }),
  execute: async (inputData) => {
    const result = evaluateArithmetic(inputData.expression);
    return { result, expression: inputData.expression };
  },
});

/**
 * Safe recursive-descent parser for arithmetic expressions.
 * Supports: numbers (including decimals), +, -, *, /, parentheses, and unary minus.
 * Throws on invalid input – no dynamic code execution is used.
 */
function evaluateArithmetic(expr: string): number {
  let pos = 0;
  const input = expr.replace(/\s+/g, "");

  function parseExpression(): number {
    let value = parseTerm();
    while (pos < input.length && (input[pos] === "+" || input[pos] === "-")) {
      const op = input[pos++];
      const right = parseTerm();
      value = op === "+" ? value + right : value - right;
    }
    return value;
  }

  function parseTerm(): number {
    let value = parseFactor();
    while (pos < input.length && (input[pos] === "*" || input[pos] === "/")) {
      const op = input[pos++];
      const right = parseFactor();
      if (op === "/" && right === 0) throw new Error("Division by zero");
      value = op === "*" ? value * right : value / right;
    }
    return value;
  }

  function parseFactor(): number {
    if (input[pos] === "(") {
      pos++; // consume '('
      const value = parseExpression();
      if (input[pos] !== ")") throw new Error("Missing closing parenthesis");
      pos++; // consume ')'
      return value;
    }
    if (input[pos] === "-") {
      pos++;
      return -parseFactor();
    }
    return parseNumber();
  }

  function parseNumber(): number {
    const start = pos;
    if (pos < input.length && input[pos] === "-") pos++;
    while (pos < input.length && /[0-9.]/.test(input[pos])) pos++;
    const numStr = input.slice(start, pos);
    const num = Number(numStr);
    if (isNaN(num)) throw new Error(`Invalid number: "${numStr}"`);
    return num;
  }

  const result = parseExpression();
  if (pos !== input.length) {
    throw new Error(`Unexpected character at position ${pos}: "${input[pos]}"`);
  }
  return result;
}
