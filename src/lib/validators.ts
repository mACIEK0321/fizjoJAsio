import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, "Imię musi mieć co najmniej 2 znaki")
    .max(50, "Imię może mieć maksymalnie 50 znaków"),
  email: z.string().email("Podaj poprawny adres e-mail"),
  phone: z
    .string()
    .regex(/^(\+?48)?[\s-]?\d{3}[\s-]?\d{3}[\s-]?\d{3}$/, "Podaj poprawny numer telefonu")
    .or(z.literal("")),
  message: z
    .string()
    .min(10, "Wiadomość musi mieć co najmniej 10 znaków")
    .max(1000, "Wiadomość może mieć maksymalnie 1000 znaków"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
