import { defineConfig, env } from "prisma/config";

/**
 * Config for the Prisma CLI (migrate / generate / studio). This file is not
 * used at runtime — the app connects through the driver adapter in
 * `src/lib/db.ts`.
 *
 * Prisma 7 dropped automatic `.env` loading, so the file is read explicitly.
 * Node's built-in loader keeps this free of a `dotenv` dependency. It throws
 * when the file is absent, which is the normal case in CI and on Vercel where
 * DATABASE_URL arrives as a real environment variable, so the miss is ignored.
 */
try {
  process.loadEnvFile(".env");
} catch {
  // No .env on disk — rely on the ambient environment.
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // DIRECT_URL, not DATABASE_URL: migrations need Neon's unpooled endpoint.
    url: env("DIRECT_URL"),
  },
});
