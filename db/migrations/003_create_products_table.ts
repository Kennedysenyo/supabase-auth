import { sql } from "../db.ts";

export const up = async () => {
  await sql`
    CREATE TABLE IF NOT EXISTS products (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name VARCHAR(100) NOT NULL,
      description TEXT,
      price NUMERIC(10, 2) NOT NULL,
      size INTEGER,
      color VARCHAR(50),
      stock INTEGER DEFAULT 0,
      created_at TIMESTAMP NOT NULL DEFAULT now(),
      updated_at TIMESTAMP NOT NULL DEFAULT now(),
      added_by UUID REFERENCES profiles(id)
    );
  `;

  await sql`
    DROP TRIGGER IF EXISTS products_updated_at ON products;
  `;

  await sql`
    CREATE TRIGGER products_updated_at
    BEFORE UPDATE ON products
    FOR EACH ROW
    EXECUTE FUNCTION set_updated_at();
  `;
};
