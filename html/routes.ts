import { Hono } from "hono";
import hello from "./hello/index.tsx";

const app = new Hono();

app.route("/hello", hello);

export default app;
