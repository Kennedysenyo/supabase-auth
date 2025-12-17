import { Resend } from "resend";
const resendAPIKey = process.env.RESEND_API_KEY!;
if (!resendAPIKey) {
  throw new Error("Provide RESEND_API_KEY environment variable!");
}
export const resend = new Resend(resendAPIKey);
