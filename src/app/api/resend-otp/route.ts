"use server";

import { generateOTPCode } from "@/actions/auth/otp";
import { isCorrectFormat } from "@/utils/isCorrectFormat";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (request: NextRequest) => {
  try {
    const { type, email, password } = await request.json();

    if (!type && (type !== "recovery" || type !== "signup")) {
      return NextResponse.json(
        {
          message:
            "Invalid type parameter! Type is either 'recovery' or 'signup'.",
        },
        { status: 400 }
      );
    }

    if (!email || !isCorrectFormat("email", email)) {
      return NextResponse.json(
        { message: "Invalid email format" },
        { status: 400 }
      );
    }

    if (type === "signup" && !password) {
      return NextResponse.json(
        {
          message: "Password is required for signup OTP resend",
        },
        { status: 400 }
      );
    }

    const response = await generateOTPCode(type, email, password);
    if (response) {
      return NextResponse.json({ message: response }, { status: 400 });
    }
    return NextResponse.json(
      { message: `Another OTP code sent to ${email}` },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message);
      return NextResponse.json({ message: error.message }, { status: 500 });
    }
    return NextResponse.json({ message: error as string }, { status: 500 });
  }
};
