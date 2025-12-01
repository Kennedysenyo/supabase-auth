import OTPEmail from "@/emails/OTP";
import PasswordResetEmail from "@/emails/PasswordReset";
import WelcomeEmail from "@/emails/Welcome";
import { resend } from "@/lib/resend/resend";
import { handleError } from "@/utils/error-handler";

export const sendWelcomeEmailAction = async (email: string) => {
  try {
    const baseUrl = process.env.BASE_URL!;
    if (!baseUrl) {
      throw new Error(
        "BASE_URL environment variable is required for sending emails."
      );
    }
    const url = `${baseUrl}/products`;

    await resend.emails.send({
      from: `GYM Purpose <welcome@kencoding.dev>`,
      to: email,
      subject: "Welcome to GYM Purpose",
      react: WelcomeEmail({ url, domain: baseUrl }),
    });
  } catch (error) {
    console.error(handleError(error));
  }
};

export const sendResetPasswordEmailAction = async (
  email: string,
  name?: string
) => {
  try {
    const baseUrl = process.env.BASE_URL!;
    if (!baseUrl) {
      throw new Error(
        "BASE_URL environment variable is required to send email"
      );
    }
    await resend.emails.send({
      from: "GYM Purpose <noreply@kencoding.dev>",
      to: email,
      subject: "Password Has Been Reset",
      react: PasswordResetEmail({ domain: baseUrl }),
    });
  } catch (error) {
    console.error(handleError(error));
  }
};

export const sendOTPEmailAction = async (
  email: string,
  otp: string,
  type: "recovery" | "signup"
) => {
  try {
    const baseUrl = process.env.BASE_URL!;

    if (!baseUrl) {
      throw new Error(
        "BASE_URL environment variable is required to send email"
      );
    }

    const subject =
      type === "signup" ? "Signup Verification Code" : "Password Recovery OTP";

    await resend.emails.send({
      from: "GYM Purpose <noreply@kencoding.dev>",
      to: email,
      subject,
      react: OTPEmail({ code: otp, type, domain: baseUrl }),
    });
  } catch (error) {
    console.error(handleError(error));
  }
};
