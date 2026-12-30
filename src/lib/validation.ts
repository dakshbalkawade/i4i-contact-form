import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .email("Enter a valid email address.")
    .max(254, "Email must be 254 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Message must contain at least 10 characters.")
    .max(2000, "Message must be 2,000 characters or fewer.")
});

export type ContactInput = z.infer<typeof contactSchema>;
