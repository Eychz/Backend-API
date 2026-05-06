import { prisma } from "@/lib/prisma";
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  TokenExpiry,
} from "@/lib/jwt";

export const RefreshTokenService = async (token: string) => {
  if (!token) {
    return {
      code: 401,
      status: "error",
      message: "Refresh token is required",
    };
  }

  const payload = verifyRefreshToken(token);
  if (!payload) {
    return {
      code: 401,
      status: "error",
      message: "Invalid or expired refresh token",
    };
  }

  const user = await prisma.user.findUnique({
    where: { id: payload.sub },
  });

  if (!user) {
    return {
      code: 401,
      status: "error",
      message: "User not found",
    };
  }

  const accessToken = signAccessToken(
    user.id,
    payload.role,
    TokenExpiry.ACCESS_TOKEN_EXPIRES
  );
  
  // Optional: Rotate refresh token
  const newRefreshToken = signRefreshToken(
    user.id,
    payload.role,
    TokenExpiry.REFRESH_TOKEN_EXPIRES
  );

  return {
    code: 200,
    status: "success",
    message: "Token refreshed successfully",
    data: {
      tokens: { accessToken, refreshToken: newRefreshToken },
    },
  };
};
