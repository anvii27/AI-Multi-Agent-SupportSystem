export type AgentType = "support" | "order" | "billing" | "fallback";

export function routeIntent(message: string): AgentType {
  const text = message.toLowerCase();

  if (
    text.includes("refund") ||
    text.includes("payment") ||
    text.includes("invoice")
  ) {
    return "billing";
  }

  if (
    text.includes("order") ||
    text.includes("delivery") ||
    text.includes("tracking")
  ) {
    return "order";
  }

  if (
    text.includes("help") ||
    text.includes("issue") ||
    text.includes("support")
  ) {
    return "support";
  }

  return "fallback";
}
