export type AgentInfo = {
  type: "support" | "order" | "billing";
  description: string;
  capabilities: string[];
};

export const agents: AgentInfo[] = [
  {
    type: "support",
    description: "Handles general support inquiries and troubleshooting",
    capabilities: [
      "Answer FAQs",
      "Troubleshoot common issues",
      "Use conversation history for context",
    ],
  },
  {
    type: "order",
    description: "Handles order-related queries",
    capabilities: [
      "Fetch order status",
      "Track delivery",
      "Handle cancellations",
    ],
  },
  {
    type: "billing",
    description: "Handles billing and payment-related queries",
    capabilities: [
      "Fetch invoices",
      "Check refund status",
      "Handle payment issues",
    ],
  },
];
