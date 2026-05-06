import { z } from "zod";

export const createDreamSchema = z.object({
    body: z.object({
        title: z
            .string({ message: "Title is required" }),
        content: z
            .string({ message: "Content is required" }),
        lucidityLevel: z
            .string({ message: "Lucidity level is required" }),
        date: z
            .string()
            .optional()
            .transform((value) => (value ? new Date(value) : undefined)),
    })
});