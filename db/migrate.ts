import { error } from "console";
import fs from "fs";
import path from "path";

const migrationDir = path.join(process.cwd(), "db", "migrations");

const runMigrations = async () => {
  const files = fs
    .readdirSync(migrationDir)
    .filter((f) => f.endsWith(".ts"))
    .sort();

  for (const file of files) {
    const migration = await import(path.join(migrationDir, file));
    console.log(`Running migrations: ${file}`);
    await migration.up();
  }

  console.log("All migrations excuted successfully.");
};

runMigrations().catch((error) => {
  console.error("Migration failed: ", error);
  process.exit(1);
});
