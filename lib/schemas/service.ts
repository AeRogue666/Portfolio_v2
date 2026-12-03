import { z } from "zod";
import { metadataSchema } from "./common";
import { responsiveImageSchema } from "./image";

export const serviceSchema = z.object({
  ...metadataSchema,
  title: z.string().default(""),
  shortDescription: z.string().default(""),
  description: z
    .array(
      z.object({
        title: z.string().default(""),
        content: z.string().default(""),
        children: z.array(
          z
            .object({
              title: z.string().default(""),
              content: z.string().default(""),
            })
            .optional(),
        ),
      }),
    ).optional(),
  feed_title: z.string().default(""),
  feed_summary: z.string().default(""),
  accessible_name: z.string().default(""),
  translationKey: z.string().default(""),
  features: z.array(z.string()).optional(),
  tag: z.string().default(""),
  tags: z.array(z.string()).optional().default([]),
  packages: z
    .array(
      z.object({
        title: z.string().default(""),
        children: z.array(
          z
            .object({
              title: z.string().default(""),
              description: z.string().default(""),
              price: z.string().default(""),
              ttc: z.boolean().default(false),
              features: z.array(z.string()),
            })
            .optional(),
        ),
      }),
    )
    .optional(),
  image: responsiveImageSchema.optional(),
  highlighted: z.boolean().default(false),
});
