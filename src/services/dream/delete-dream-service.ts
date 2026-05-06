import { dreamRepository } from "@/repositories/dream.repository";

export const DeleteDreamService = async (id: string, userId: string) => {
  const dream = await dreamRepository.findByIdAndUserId(id, userId);

  if (!dream) {
    throw new Error("Dream not found or not authorized to delete");
  }

  await dreamRepository.delete(id, userId);

  return "Dream deleted successfully";
};
