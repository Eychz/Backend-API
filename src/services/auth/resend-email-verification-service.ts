import crypto from "crypto";
import { userRepository } from "@/repositories/user.repository";
import { tokenRepository } from "@/repositories/token.repository";
import * as mailer from "@/utils/mailer";
import { TokenType } from "@/generated/prisma/client";

export const ResendEmailVerificationService = async (email: string) => {
  const user = await userRepository.findByEmail(email);

  if (!user) {
    return {
      code: 404,
      status: "error",
      message: "User not found",
    };
  }

  if (user.isVerified) {
    return {
      code: 400,
      status: "error",
      message: "Email is already verified",
    };
  }

  // Generate new verification token
  const verificationToken = crypto.randomUUID();

  // Create or update token in Token table
  await tokenRepository.create({
    userId: user.id,
    token: verificationToken,
    type: TokenType.EMAIL_VERIFY,
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
  });

  await mailer.sendVerificationEmail(email, verificationToken);

  return {
    code: 200,
    status: "success",
    message: "Verification email sent. Please check your inbox.",
  };
};
