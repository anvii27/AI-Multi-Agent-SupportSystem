import { Hono } from "hono";
import { errorMiddleware } from "./middleware/error.middleware";
import { ChatService } from "./services/chat.service";
import {
  getConversationHistory,
  listConversations,
  deleteConversation,
} from "./data/conversation.store";
import { rateLimitMiddleware } from "./middleware/rateLimit.middleware";
import { agents } from "./config/agents.config";

const app = new Hono();

app.use("/api/chat/*", rateLimitMiddleware);

// Global Error Handling Middleware
app.use("*", errorMiddleware);

// Health Check
app.get("/health", (c) => {
  return c.json({ status: "ok" });
});

// Chat Endpoint (single source of truth)
app.post("/api/chat/message", async (c) => {
  const body = await c.req.json();

  if (!body.message || !body.userId) {
    return c.json({ error: "message and userId are required" }, 400);
  }

  const response = await ChatService.handleMessage(body);

  return c.json(response);
});

app.get("/api/chat/conversations/:id", (c) => {
  const id = c.req.param("id");
  return c.json(getConversationHistory(id));
});

app.get("/api/chat/conversations", (c) => {
  return c.json(listConversations());
});

app.delete("/api/chat/conversations/:id", (c) => {
  const id = c.req.param("id");
  deleteConversation(id);
  return c.json({ success: true });
});

app.post("/api/chat/messages/stream", async (c) => {
  const body = await c.req.json();

  if (!body.message || !body.userId) {
    return c.json({ error: "message and userId required" }, 400);
  }

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      // typing indicator
      controller.enqueue(
        encoder.encode(
          JSON.stringify({ type: "status", value: "typing" }) + "\n",
        ),
      );

      await new Promise((r) => setTimeout(r, 700));

      const result = await ChatService.handleMessage(body);

      const words = result.reply.split(" ");

      for (const word of words) {
        controller.enqueue(
          encoder.encode(
            JSON.stringify({ type: "chunk", value: word + " " }) + "\n",
          ),
        );
        await new Promise((r) => setTimeout(r, 50));
      }

      controller.enqueue(
        encoder.encode(
          JSON.stringify({ type: "done", agent: result.agent }) + "\n",
        ),
      );

      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
});

app.get("/api/agents", () => {
  return new Response(JSON.stringify(agents), {
    headers: { "Content-Type": "application/json" },
  });
});

app.get("/api/agents/:type/capabilities", (c) => {
  const type = c.req.param("type");

  const agent = agents.find((a) => a.type === type);

  if (!agent) {
    return c.json({ error: "Agent not found" }, 404);
  }

  return c.json({
    type: agent.type,
    capabilities: agent.capabilities,
  });
});

export default app;
