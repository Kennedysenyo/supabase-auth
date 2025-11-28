import PasswordResetEmail from "@/emails/PasswordReset";
import WelcomeEmail from "@/emails/Welcome";
import { resend } from "@/lib/resend/resend";

export const sendWelcomeEmailAction = async (
  email: string,
  subject: string,
  url: string,
  domain: string
) => {
  await resend.emails.send({
    from: `welcome@kencoding.dev`,
    to: email,
    subject,
    react: WelcomeEmail({ url, domain }),
  });
};

export const sendResetPasswordEmailAction = async (
  email: string,
  domain: string,
  name?: string
) => {
  await resend.emails.send({
    from: "noreply@kencoding.dev",
    to: email,
    subject: "Password Has Been Reset",
    react: PasswordResetEmail({ domain }),
  });
};
