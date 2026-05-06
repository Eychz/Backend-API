import { z } from "zod";

export const updateDreamSchema = z.object({
    body: z.object({
        title: z
            .string({ message: "Title is required" })
            .optional(),
        content: z
            .string({ message: "Content is required" })
            .optional(),
        lucidityLevel: z
            .string({ message: "Lucidity level is required" })
            .optional(),
        date: z
            .string()
            .optional()
            .transform((value) => (value ? new Date(value) : undefined)),
    })
});