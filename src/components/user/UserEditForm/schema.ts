import { z } from "zod";

export const userEditFormSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }).max(50, {
    message: "Name must not exceed 50 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  country: z.string().min(1, {
    message: "Please select a country.",
  }),
  language: z.string().min(1, {
    message: "Please select a language.",
  }),
});

export type UserEditFormValues = z.infer<typeof userEditFormSchema>;
