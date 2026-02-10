import { routeIntent } from "../agents/router.agent";
import { supportAgent } from "../agents/support.agent";
import { orderAgent } from "../agents/order.agent";
import { billingAgent } from "../agents/billing.agent";
import { addMessage, getConversationHistory } from "../data/conversation.store";

type ChatPayload = {
  message: string;
  history?: string[];
  userId?: string;
  conversationId?: string;
};

export class ChatService {
  static async handleMessage(payload: ChatPayload) {
    const {
      message,
      userId,
      history = [],
      conversationId = "default",
    } = payload;

    if (!message) {
      throw new Error("Message is required");
    }

    addMessage(conversationId, "user", message);

    const conversationHistory = getConversationHistory(conversationId).map(
      (m) => m.content,
    );

    const intent = routeIntent(message);

    let agentReply: string;

    switch (intent) {
      case "support":
        agentReply = (await supportAgent(message, conversationHistory)).reply;
        break;

      case "order":
        if (!userId) {
          agentReply = "User ID is required for order queries.";
          break;
        }
        agentReply = (await orderAgent(message, userId)).reply;
        break;

      case "billing":
        agentReply = (await billingAgent(message, conversationHistory)).reply;
        break;

      default:
        agentReply =
          "I'm not sure I understood that. Let me connect you to a human agent.";
    }

    addMessage(conversationId, "agent", agentReply);

    return {
      agent: intent,
      reply: agentReply,
    };
  }
}
