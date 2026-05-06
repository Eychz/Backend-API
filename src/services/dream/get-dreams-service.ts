import { dreamRepository } from "@/repositories/dream.repository";

export const GetDreamsService = async (userId: string) => {
  return await dreamRepository.findManyByUserId(userId);
};
