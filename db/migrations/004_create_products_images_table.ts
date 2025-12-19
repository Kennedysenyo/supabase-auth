import { sql } from "../db.ts";

export const up = async () => {
  // await sql`
  // DROP TABLE IF EXISTS product_images;
  // `;

  await sql`
    CREATE TABLE IF NOT EXISTS product_images (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
      url TEXT NOT NULL,
      alt_text TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT now(),
      updated_at TIMESTAMP NOT NULL DEFAULT now()
    );
  `;

  await sql`
    DROP TRIGGER IF EXISTS product_images_updated_at ON product_images;
  `;

  await sql`
    CREATE TRIGGER product_images_updated_at
    BEFORE UPDATE ON product_images
    FOR EACH ROW
    EXECUTE FUNCTION set_updated_at();
  `;
};
