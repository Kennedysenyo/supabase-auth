import { sql } from "../db.ts";

export const up = async () => {
  await sql`
    CREATE TABLE IF NOT EXISTS inventory (
      product_id UUID PRIMARY KEY REFERENCES products(id) ON DELETE CASCADE,
      quantity INTEGER NOT NULL CHECK (quantity >= 0),
      updated_at TIMESTAMP NOT NULL DEFAULT now()
    );
  `;

  await sql`
    DROP TRIGGER IF EXISTS inventory_updated_at ON inventory;
  `;

  await sql`
    CREATE TRIGGER inventory_updated_at
    BEFORE UPDATE ON inventory
    FOR EACH ROW
    EXECUTE FUNCTION set_updated_at();
  `;
};
