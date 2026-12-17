import { z } from "zod";

export const CreateReleaseSchema = z.object({
  name: z.string().trim().min(1, "Release name is required"),
  date: z.string().min(1, "Release date is required"),
  additionalInfo: z.string(),
});

export type CreateReleaseFormValues = z.infer<typeof CreateReleaseSchema>;

export const UpdateReleaseSchema = z.object({
  name: z.string().trim().min(1).optional(),
  date: z.string().min(1).optional(),
  additionalInfo: z.string().optional(),
  steps: z
    .array(z.object({ stepId: z.string().min(3), completed: z.boolean() }))
    .optional(),
});

export type UpdateReleaseFormValues = z.infer<typeof UpdateReleaseSchema>;
