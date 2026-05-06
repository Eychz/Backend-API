import { dreamRepository } from "@/repositories/dream.repository";

export const GetDreamByIdService = async (id: string, userId: string) => {
  const dream = await dreamRepository.findByIdAndUserId(id, userId);
  if (!dream) {
    throw new Error("Dream not found");
  }
  return dream;
};
