import { z } from "zod";

import { toLatinDigits } from "./lostid-logic";

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  phone: z
    .string()
    .trim()
    .transform(toLatinDigits)
    .pipe(z.string().regex(/^[0-9+\s-]{6,20}$/)),
  message: z.string().trim().min(1).max(1000),
  // Hidden field a person leaves empty.
  trap: z.string().max(200).default(""),
});

export type ContactInput = z.input<typeof contactSchema>;
