import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const connectionString = process.env.POSTGRES_URL;

if (!connectionString) {
  throw new Error(
    "Missing database connection URL. Set POSTGRES_URL in your environment.",
  );
}

const globalForDb = globalThis as typeof globalThis & {
  dbClient?: ReturnType<typeof postgres>;
};

const client =
  globalForDb.dbClient ??
  postgres(connectionString, {
    // Recommended for serverless/runtime environments.
    prepare: false,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.dbClient = client;
}

const db = drizzle(client, {
  schema,
  casing: "snake_case",
});

export { db };
export type DbClient = typeof db;
