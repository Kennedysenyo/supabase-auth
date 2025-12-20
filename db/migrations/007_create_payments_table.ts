import { sql } from "../db.ts";

export const up = async () => {
  await sql`
    CREATE TABLE IF NOT EXISTS payments (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      amount NUMERIC(10, 2) NOT NULL,
      currency VARCHAR(3) NOT NULL DEFAULT 'GHS',
      provider TEXT NOT NULL DEFAULT 'paystack',
      status TEXT NOT NULL CHECK (status IN ('pending', 'success', 'failed')),
      provider_reference TEXT UNIQUE,
      provider_response JSONB,
      created_at TIMESTAMP NOT NULL DEFAULT now(),
      updated_at TIMESTAMP NOT NULL DEFAULT now()
    );
  `;

  await sql`
   DROP TRIGGER IF EXISTS payments_updated_at ON payments;
  `;

  await sql`
    CREATE TRIGGER payments_updated_at 
    BEFORE UPDATE ON payments
    FOR EACH ROW
    EXECUTE FUNCTION set_updated_at();
  `;
};
