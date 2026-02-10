type Message = {
  role: "user" | "agent";
  content: string;
  timestamp: number;
};

type Conversation = {
  id: string;
  messages: Message[];
};

const conversations: Record<string, Conversation> = {};

export function getConversation(conversationId: string): Conversation {
  if (!conversations[conversationId]) {
    conversations[conversationId] = {
      id: conversationId,
      messages: [],
    };
  }
  return conversations[conversationId];
}

export function addMessage(
  conversationId: string,
  role: "user" | "agent",
  content: string,
) {
  const conversation = getConversation(conversationId);
  conversation.messages.push({
    role,
    content,
    timestamp: Date.now(),
  });
}

export function getConversationHistory(conversationId: string): Message[] {
  return getConversation(conversationId).messages;
}

export function listConversations() {
  return Object.values(conversations);
}

export function deleteConversation(conversationId: string) {
  delete conversations[conversationId];
}
