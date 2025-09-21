import { Hono } from "hono";
import { Message } from "./components/message.tsx";
const app = new Hono();

app.get("/", (c) => {
  const message = "Hello!";
  return c.html(<Message message={message} />);
});

export default app;
