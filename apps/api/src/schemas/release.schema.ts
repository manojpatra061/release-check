import { z } from "zod";

export const CreateReleaseSchema = z.object({
  name: z.string().trim().min(1, "Release name is required"),
  date: z.iso.date("Invalid release date"),
  additionalInfo: z.string().optional(),
});
