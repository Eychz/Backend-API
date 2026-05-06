import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { signAccessToken, signRefreshToken, TokenExpiry } from "@/lib/jwt";

export const LoginCredentialsService = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    return {
      code: 401,
      status: "error",
      message: "Invalid credentials",
    };
  }

  // Support both custom hash and bcrypt if necessary, but matching your recent edit:
  const isMatch = await bcrypt.compare(password, user.password);
  
  if (!isMatch) {
    return {
      code: 401,
      status: "error",
      message: "Invalid credentials",
    };
  }

  if (!user.isVerified) {
    return {
      code: 403,
      status: "error",
      message: "Please verify your email first",
    };
  }

  const accessToken = signAccessToken(
    user.id,
    "user",
    TokenExpiry.ACCESS_TOKEN_EXPIRES
  );
  const refreshToken = signRefreshToken(
    user.id,
    "user",
    TokenExpiry.REFRESH_TOKEN_EXPIRES
  );

  return {
    code: 200,
    status: "success",
    message: "Login successful",
    data: {
      tokens: { accessToken, refreshToken },
      user: { id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName },
    },
  };
};
