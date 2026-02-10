import { Hono } from "hono";
const app = new Hono();
app.get("/health", (c) => {
  return c.json({
    status: "ok",
    message: "Server is healthy",
  });
});
export default app;
