import { createFactory } from "hono/factory";
import { serveStatic } from "hono/deno";
import { env } from 'hono/adapter'
import { load } from "@std/dotenv";
import html from "@html/routes.ts";
import api from "@api/routes.ts";

const factory = createFactory();

function setupHonoApp() {
  const app = factory.createApp();

  app.use(
    "/static/*",
    serveStatic({
      root: "./",
      onNotFound: (path, c) => {
        console.log(`${path} is not found, request: ${c.req.path}`);
      },
    }),
  );

  app.get("/health", (c) => {
    return c.json({
      message: "healthy",
      timestamp: new Date().toISOString(),
      env: env(c).NODE_ENV,
    }, 200);
  });

  app.route("/", html);

  app.route("/api", api);

  app.get("*", (c) => {
    return c.json({ message: "Not Found!" }, 404);
  });

  return app;
}

async function startDenoServer() {
  try {
    await load({ export: true });

    const app = setupHonoApp();

    const port = parseInt(Deno.env.get("PORT") || "8000");
    const hostname = Deno.env.get("HOST") || "0.0.0.0";

    Deno.serve({
      port,
      hostname,
    }, app.fetch);
    
    console.log(`🚀 Server running on http://${hostname}:${port}`);
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    Deno.exit(1);
  }
}

// Handle graceful shutdown
Deno.addSignalListener("SIGINT", () => {
  console.log("\n🛑 Received SIGINT, shutting down gracefully...");
  Deno.exit(0);
});

Deno.addSignalListener("SIGTERM", () => {
  console.log("\n🛑 Received SIGTERM, shutting down gracefully...");
  Deno.exit(0);
});

// Start the server
if (import.meta.main) {
  await startDenoServer();
}
