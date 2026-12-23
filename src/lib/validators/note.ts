import { z } from "zod";

export const createNoteSchema = z.object({
  title: z
    .string({ message: "Title must be a string" })
    .trim()
    .min(1, "Title is required")
    .max(120, "Title must be at most 120   characters"),
  content: z
    .string({ message: "Content must be a string" })
    .trim()
    .min(1, "Content is required")
    .max(5000, "Content must be at most 5000 characters"),
});

export const updateNoteSchema = createNoteSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one field to update",
  });

export type CreateNoteInput = z.infer<typeof createNoteSchema>;
export type UpdateNoteInput = z.infer<typeof updateNoteSchema>;
