import { createMiddleware } from "hono/factory";
import type { DatabasePool } from "@drizzle";

// Extend Hono's context to include database pool
declare module "hono" {
  interface ContextVariableMap {
    db: DatabasePool;
  }
}

/**
 * Database pool middleware - injects database pool into Hono context
 * This follows the dependency injection pattern recommended for Hono applications
 */
export function databaseMiddleware(pool: DatabasePool) {
  return createMiddleware(async (c, next) => {
    // Inject the database pool into the context
    c.set("db", pool);
    await next();
  });
}

/**
 * Helper function to get database pool from context
 * Provides type safety and better error handling
 */
export function getDatabaseFromContext(
  c: { get: (key: string) => unknown },
): DatabasePool {
  const db = c.get("db");
  if (!db) {
    throw new Error(
      "Database pool not available in context. Ensure databaseMiddleware is registered.",
    );
  }
  return db as DatabasePool;
}

/**
 * Conditional database middleware - only injects database for specific routes
 */
export function conditionalDatabaseMiddleware(
  pool: DatabasePool,
  condition: (path: string, method: string) => boolean,
) {
  return createMiddleware(async (c, next) => {
    const path = c.req.path;
    const method = c.req.method;

    if (condition(path, method)) {
      // Apply database middleware
      return databaseMiddleware(pool)(c, next);
    }

    // Skip database injection
    await next();
  });
}

/**
 * Route-specific database middleware - only for specified routes
 */
export function routeSpecificDatabaseMiddleware(
  pool: DatabasePool,
  allowedRoutes: string[],
) {
  return conditionalDatabaseMiddleware(pool, (path) => {
    return allowedRoutes.some((route) => path.startsWith(route));
  });
}

/**
 * Handler-level database injection - use in individual handlers
 */
export function withDatabase<T extends unknown[], R>(
  pool: DatabasePool,
  handler: (db: DatabasePool, ...args: T) => R,
) {
  return (...args: T): R => {
    return handler(pool, ...args);
  };
}

/**
 * Create a database-aware handler factory
 */
export function createDatabaseHandler(pool: DatabasePool) {
  return {
    /**
     * Create a handler that has access to the database
     */
    create: <T extends unknown[], R>(
      handler: (db: DatabasePool, ...args: T) => R,
    ) => {
      return (...args: T): R => {
        return handler(pool, ...args);
      };
    },

    /**
     * Create middleware that injects database only for this handler
     */
    middleware: () => databaseMiddleware(pool),
  };
}
