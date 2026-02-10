const requests = new Map<string, { count: number; time: number }>();

export async function rateLimitMiddleware(c: any, next: any) {
  const ip = c.req.header("x-forwarded-for") || "local";
  const now = Date.now();

  const record = requests.get(ip);

  if (!record || now - record.time > 60_000) {
    requests.set(ip, { count: 1, time: now });
  } else {
    record.count++;
    if (record.count > 20) {
      return c.json(
        { error: "Too many requests. Please try again later." },
        429,
      );
    }
  }

  await next();
}
