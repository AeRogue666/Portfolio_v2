import { z } from "zod";
import { metadataSchema } from "./common";
import { responsiveImageSchema } from "./image";

export const contentSchema = z.object({
  ...metadataSchema,
  title: z.string().default(""),
  description: z.string().optional().default(""),

  feed_title: z.string().default(""),
  feed_summary: z.string().optional().default(""),
  image: responsiveImageSchema.optional(),

  tags: z.array(z.string()).optional().default([]),
});
