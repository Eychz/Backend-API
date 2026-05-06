import { userRepository } from "@/repositories/user.repository";
import { tokenRepository } from "@/repositories/token.repository";
import { TokenType } from "@/generated/prisma/client";

export const VerifyEmailService = async (token: string) => {
  const tokenRecord = await tokenRepository.findByTokenAndType(token, TokenType.EMAIL_VERIFY);

  if (!tokenRecord || (tokenRecord.expiresAt && tokenRecord.expiresAt < new Date())) {
    return {
      code: 400,
      status: "error",
      message: "Invalid or expired verification token",
    };
  }

  await userRepository.update(tokenRecord.userId, {
    isVerified: true,
  });

  await tokenRepository.consume(tokenRecord.id);

  return {
    code: 200,
    status: "success",
    message: "Email verified successfully. You can now login.",
  };
};
