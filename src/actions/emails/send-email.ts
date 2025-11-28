import OTPEmail from "@/emails/OTP";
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
    from: `GYM Purpose <welcome@kencoding.dev>`,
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
    from: "GYM Purpose <noreply@kencoding.dev>",
    to: email,
    subject: "Password Has Been Reset",
    react: PasswordResetEmail({ domain }),
  });
};

export const sendOTPEmailAction = async (
  email: string,
  subject: string,
  otp: string,
  type: "recovery" | "signup",
  domain: string
) => {
  await resend.emails.send({
    from: "GYM Purpose <noreply@kencoding.dev>",
    to: email,
    subject,
    react: OTPEmail({ code: otp, type, domain }),
  });
};
