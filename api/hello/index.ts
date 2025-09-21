import { Hono } from "hono";
import { getDatabaseFromContext } from "@middlewares/database.ts";
import { RowDataPacket } from "mysql2/promise";

const app = new Hono();

app.get("/", async (c) => {
  let tablesCount = 0;
  let message = "Hello!";
  let statusCode: 200 | 500 = 200;

  const db = getDatabaseFromContext(c);
  try {
    const [rows] = await db.execute(`SHOW TABLES`);
    tablesCount = (rows as RowDataPacket[]).length;
  } catch (error) {
    console.error("Database connection failed:", error);
    message = `Database connection failed: ${error}`;
    statusCode = 500;
  }

  return c.json({
    message,
    tablesCount,
  }, statusCode);
});

export default app;
