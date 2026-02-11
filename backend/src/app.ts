import { Hono } from "hono";
import { ChatService } from "./services/chat.service";
import { errorMiddleware } from "./middleware/error.middleware";
import { rateLimitMiddleware } from "./middleware/rateLimit.middleware";
import {
  getConversationHistory,
  listConversations,
  deleteConversation,
} from "./data/conversation.store";
import { agents } from "./config/agents.config";

const app = new Hono();

app.use("*", async (c, next) => {
  c.header("Access-Control-Allow-Origin", "*");
  c.header("Access-Control-Allow-Methods", "GET,POST,DELETE,OPTIONS");
  c.header("Access-Control-Allow-Headers", "Content-Type");

  if (c.req.method === "OPTIONS") {
    c.status(204);
    return c.body(null);
  }

  await next();
});

app.use("/api/chat/*", rateLimitMiddleware);

app.use("*", errorMiddleware);

app.get("/health", (c) => {
  return c.json({ status: "ok" });
});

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

      controller.close();
    },
  });

  return c.body(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
});

app.get("/api/agents", (c) => {
  return c.json(agents);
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
