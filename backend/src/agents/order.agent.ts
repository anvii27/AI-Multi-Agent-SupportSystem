import { orders } from "../data/order.data";

type OrderResponse = {
  reply: string;
};

export async function orderAgent(
  message: string,
  userId: string,
): Promise<OrderResponse> {
  const order = orders.find((o) => o.userId === userId);

  if (!order) {
    return { reply: "No orders found for your account." };
  }

  return {
    reply: `Order ${order.id} is currently "${order.status}". Expected delivery: ${order.expectedDelivery}.`,
  };
}
