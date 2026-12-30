import { neon, neonConfig, type NeonQueryFunction } from "@neondatabase/serverless";

type Sql = NeonQueryFunction<false, false>;

let sql: Sql | null | undefined;

function hostnameFromDatabaseUrl(url: string) {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return "";
  }
}

function isLocalDatabaseHost(hostname: string) {
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "db.localtest.me";
}

function configureLocalNeon(databaseUrl: string) {
  const hostname = hostnameFromDatabaseUrl(databaseUrl);
  if (!isLocalDatabaseHost(hostname)) return;

  const endpoint = process.env.NEON_FETCH_ENDPOINT?.trim();
  neonConfig.fetchEndpoint =
    endpoint ||
    (hostname === "db.localtest.me"
      ? "http://db.localtest.me:4444/sql"
      : "http://127.0.0.1:4444/sql");
}

export function getSql(): Sql | null {
  if (sql !== undefined) return sql;

  const databaseUrl = process.env.DATABASE_URL?.trim() ?? "";
  if (!databaseUrl) {
    sql = null;
    return sql;
  }

  try {
    configureLocalNeon(databaseUrl);
    sql = neon(databaseUrl);
  } catch (error) {
    console.error(
      "analytics database is unavailable",
      error instanceof Error ? error.name : "unknown",
    );
    sql = null;
  }

  return sql;
}
