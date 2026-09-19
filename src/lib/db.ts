import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "@prisma/client";

/**
 * Prisma client for Neon.
 *
 * Prisma 7 has no built-in connection logic — the database URL is handed to a
 * driver adapter here rather than declared in `schema.prisma`. `DATABASE_URL`
 * must be Neon's *pooled* endpoint (the host containing `-pooler`): each
 * serverless invocation opens its own short-lived connection, which would
 * exhaust a direct endpoint's connection limit. Migrations use `DIRECT_URL`
 * instead, wired up in `prisma.config.ts`.
 *
 * The instance is cached on `globalThis` outside production so that Next's
 * dev-mode hot reload reuses one client instead of leaking a new connection
 * pool on every edit.
 */
function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not set. Add it to .env locally, and to the project's " +
        "environment variables in Vercel for deployed builds.",
    );
  }

  return new PrismaClient({ adapter: new PrismaNeon({ connectionString }) });
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const db = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = db;
}
