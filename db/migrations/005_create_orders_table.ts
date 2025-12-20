import { sql } from "../db.ts";

export const up = async () => {
  await sql`
    CREATE TABLE IF NOT EXISTS orders (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      customer_id UUID NOT NULL REFERENCES profiles(id),
      status TEXT NOT NULL CHECK (
        status IN ('pending', 'paid', 'cancelled', 'failed')
      ),
      total_amount NUMERIC(10,2) NOT NULL,
      payment_reference TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT now(),
      updated_at TIMESTAMP NOT NULL DEFAULT now()
    );
  `;

  await sql`
    DROP TRIGGER IF EXISTS orders_updated_at ON orders;
  `;

  await sql`
    CREATE TRIGGER orders_updated_at
    BEFORE UPDATE ON orders
    FOR EACH ROW
    EXECUTE FUNCTION set_updated_at();
  `;
};
