import postgres from "postgres";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const dbUrl = process.env.DIRECT_URL;
// console.log("This is the connection string: ", dbUrl);
if (!dbUrl) {
  throw new Error(
    "Supabase DIRECT_URL environment variable is required to create a db connection!"
  );
}
export const sql = postgres(dbUrl, { ssl: "require" });
