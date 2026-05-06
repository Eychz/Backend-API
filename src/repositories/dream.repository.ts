import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";

export class DreamRepository {
  async create(data: Prisma.DreamUncheckedCreateInput) {
    return await prisma.dream.create({
      data,
    });
  }

  async findManyByUserId(userId: string) {
    return await prisma.dream.findMany({
      where: { userId },
      orderBy: { date: "desc" },
    });
  }

  async findByIdAndUserId(id: string, userId: string) {
    return await prisma.dream.findFirst({
      where: { id, userId },
    });
  }

  async update(id: string, userId: string, data: Prisma.DreamUpdateInput) {
    // Note: findFirst + update or just update with where
    return await prisma.dream.update({
      where: { id, userId },
      data,
    });
  }

  async delete(id: string, userId: string) {
    return await prisma.dream.delete({
      where: { id, userId },
    });
  }
}

export const dreamRepository = new DreamRepository();
