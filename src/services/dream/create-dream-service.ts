import { dreamRepository } from "@/repositories/dream.repository";

export const CreateDreamService = async (userId: string, dreamData: any) => {
  const { title, content, lucidityLevel, date } = dreamData;
  
  const dream = await dreamRepository.create({
    userId,
    title,
    content,
    lucidityLevel: lucidityLevel ? parseInt(lucidityLevel, 10) : undefined,
    date: date ? new Date(date) : new Date(),
  });

  return dream;
};
