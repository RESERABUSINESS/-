import "server-only";
import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres, { type Sql } from "postgres";
import { getServerEnv } from "@/lib/env";
import * as schema from "./schema";

export type Database = PostgresJsDatabase<typeof schema>;

export class DatabaseNotConfiguredError extends Error {
  constructor() {
    super("DATABASE_URL is not configured.");
    this.name = "DatabaseNotConfiguredError";
  }
}

interface DbHandle {
  sql: Sql;
  db: Database;
}

// Reuse one pool across hot reloads in development.
const globalForDb = globalThis as typeof globalThis & { __assistantDb?: DbHandle };

function createHandle(url: string): DbHandle {
  const sql = postgres(url, {
    max: 10,
    idle_timeout: 20,
    connect_timeout: 5,
    prepare: true,
  });
  return { sql, db: drizzle(sql, { schema }) };
}

function getHandle(): DbHandle {
  const { DATABASE_URL } = getServerEnv();
  if (!DATABASE_URL) throw new DatabaseNotConfiguredError();
  globalForDb.__assistantDb ??= createHandle(DATABASE_URL);
  return globalForDb.__assistantDb;
}

/** Lazily-created Drizzle instance. Throws DatabaseNotConfiguredError if unset. */
export function getDb(): Database {
  return getHandle().db;
}

export function getSql(): Sql {
  return getHandle().sql;
}
