import nextEnv from "@next/env";
import { neon } from "@neondatabase/serverless";

const { loadEnvConfig } = nextEnv;
loadEnvConfig(process.cwd());

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error("DATABASE_URL was not loaded. Check that .env is in the project root and restart the dev server.");
  process.exit(1);
}

try {
  const sql = neon(databaseUrl);
  await sql`SELECT 1 AS connected`;
  console.log("Database connection: successful");

  const [table] = await sql`
    SELECT to_regclass('public.agent_training_needs_responses') IS NOT NULL AS exists
  `;
  if (table?.exists) {
    console.log("Survey table: found (public.agent_training_needs_responses)");
  } else {
    console.error("Survey table: missing. Run db/schema.sql against this database.");
    process.exitCode = 1;
  }
} catch (error) {
  console.error("Database check failed.");
  if (error instanceof Error) {
    console.error("Error type:", error.name);
    const message = error.message.replace(/postgres(?:ql)?:\/\/[^\s"'`]+/gi, "[redacted connection URL]");
    console.error("Details:", message);
    const cause = error.cause;
    if (cause instanceof Error) {
      console.error("Cause type:", cause.name);
      const causeMessage = cause.message.replace(/postgres(?:ql)?:\/\/[^\s"'`]+/gi, "[redacted connection URL]");
      console.error("Cause details:", causeMessage);
      if ("code" in cause && typeof cause.code === "string") {
        console.error("Cause code:", cause.code);
      }
    }
  } else {
    console.error("Details: unknown database error");
  }
  process.exitCode = 1;
}
