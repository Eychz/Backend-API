import { dreamRepository } from "@/repositories/dream.repository";

export const UpdateDreamService = async (id: string, userId: string, dreamData: any) => {
  const dream = await dreamRepository.findByIdAndUserId(id, userId);

  if (!dream) {
    throw new Error("Dream not found or not authorized to update");
  }

  await dreamRepository.update(id, userId, {
    title: dreamData.title ?? undefined,
    content: dreamData.content ?? undefined,
    lucidityLevel: dreamData.lucidityLevel ? parseInt(dreamData.lucidityLevel, 10) : undefined,
    date: dreamData.date ? new Date(dreamData.date) : undefined,
  });

  return "Dream updated successfully";
};
