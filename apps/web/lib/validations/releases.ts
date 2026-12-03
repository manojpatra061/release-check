import { z } from "zod";

export const CreateReleaseSchema = z.object({
  name: z.string().trim().min(1, "Release name is required"),
  date: z.string().min(1, "Release date is required"),
  additionalInfo: z.string(),
});

export type CreateReleaseFormValues = z.infer<
  typeof CreateReleaseSchema
>;