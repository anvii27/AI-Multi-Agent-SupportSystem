export type Order = {
  id: string;
  userId: string;
  status: string;
  expectedDelivery: string;
  items?: { name: string; qty: number }[];
};

export const orders: Order[] = [
  {
    id: "order_001",
    userId: "user_123",
    status: "Processing",
    expectedDelivery: "2026-02-15",
    items: [{ name: "Widget A", qty: 2 }],
  },
  {
    id: "order_002",
    userId: "user_456",
    status: "Shipped",
    expectedDelivery: "2026-02-12",
    items: [{ name: "Widget B", qty: 1 }],
  },
];
