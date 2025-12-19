import postgres from "postgres";

const dbUrl = process.env.DATABASE_URL;
if (!dbUrl) {
  throw new Error(
    "DATABASE_URL environment variable is required to create a db connection!"
  );
}
export const sql = postgres(dbUrl, { ssl: "require" });
