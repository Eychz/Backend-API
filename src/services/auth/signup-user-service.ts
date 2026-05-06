import bcrypt from "bcryptjs";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import * as mailer from "@/utils/mailer";
import { TokenType } from "@/generated/prisma/client";

export const SignupUserService = async (
  firstName: string, 
  lastName: string, 
  email: string, 
  password: string
) => {
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    return {
      code: 400,
      status: "error",
      message: "User already exists",
    };
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const verificationToken = crypto.randomUUID();

  // Use a transaction to create both User and Token
  const newUser = await prisma.$transaction(async (tx) => {
    // 1. Create the user
    const user = await tx.user.create({
      data: {
        firstName,
        lastName,
        email,
        password: hashedPassword,
        role: "USER",
      },
    });

    // 2. Create the verification token in the Token table
    await tx.token.create({
      data: {
        userId: user.id,
        token: verificationToken,
        type: TokenType.EMAIL_VERIFY,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
      },
    });

    return user;
  });

  // 3. Send the email using the token we generated
  await mailer.sendVerificationEmail(email, verificationToken);

  return {
    code: 201,
    status: "success",
    message: "Account created successfully. Please check your email to verify your account.",
    data: { id: newUser.id, email: newUser.email },
  };
};
