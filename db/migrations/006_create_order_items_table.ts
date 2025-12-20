import { sql } from "../db.ts";

export const up = async () => {
  await sql`
    CREATE TABLE IF NOT EXISTS order_items (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      product_id UUID NOT NULL REFERENCES products(id),
      quantity INTEGER NOT NULL CHECK (quantity > 0),
      price_at_purchase NUMERIC(10, 2) NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT now()
    );
  `;
};
