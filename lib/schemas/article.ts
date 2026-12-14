import { z } from "zod";
import { metadataSchema } from "./common";

export const articleSchema = z.object({
  ...metadataSchema,
  kind: z.literal("article"),

  accessible_name: z.string().default(""),
  translationKey: z.string().default(""),
  links: z
    .object({
      linkedin: z.string().optional(),
      devto: z.string().optional(),
      medium: z.string().optional(),
    })
    .optional(),
});
