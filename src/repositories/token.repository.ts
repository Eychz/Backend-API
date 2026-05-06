import { prisma } from "@/lib/prisma";
import { Prisma, TokenType } from "@/generated/prisma/client";

export class TokenRepository {
  async create(data: Prisma.TokenUncheckedCreateInput) {
    return await prisma.token.create({
      data,
    });
  }

  async findByTokenAndType(token: string, type: TokenType) {
    return await prisma.token.findFirst({
      where: {
        token,
        type,
        consumedAt: null,
        revokedAt: null,
      },
    });
  }

  async revoke(id: string) {
    return await prisma.token.update({
      where: { id },
      data: { revokedAt: new Date() },
    });
  }

  async consume(id: string) {
    return await prisma.token.update({
      where: { id },
      data: { consumedAt: new Date() },
    });
  }
}

export const tokenRepository = new TokenRepository();
