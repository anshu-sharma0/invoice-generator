import { z } from "zod";

const trimmedString = z.string().trim();

export const signInSchema = z.object({
  email: trimmedString.email("Enter a valid email address."),
  password: trimmedString.min(8, "Password must be at least 8 characters."),
  redirectTo: trimmedString.optional(),
});

export const signUpSchema = z.object({
  name: trimmedString.min(2, "Name must be at least 2 characters."),
  phone: trimmedString
    .min(10, "Phone number must be at least 10 digits.")
    .max(20, "Phone number is too long."),
  email: trimmedString.email("Enter a valid email address."),
  password: trimmedString.min(8, "Password must be at least 8 characters."),
  redirectTo: trimmedString.optional(),
});

export type SignInInput = z.infer<typeof signInSchema>;
export type SignUpInput = z.infer<typeof signUpSchema>;
