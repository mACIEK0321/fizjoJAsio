"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormData } from "@/lib/validators";
import AnimatedSection from "./AnimatedSection";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("loading");

    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Błąd wysyłania");

      setStatus("success");
      reset();
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="kontakt" className="bg-muted py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Info */}
          <AnimatedSection>
            <span className="mb-2 inline-block rounded-full bg-primary-100 px-4 py-1.5 text-sm font-medium text-primary-700">
              Kontakt
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Umów się na wizytę
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Masz pytania lub chcesz umówić się na wizytę? Wypełnij formularz, a
              odezwiemy się najszybciej jak to możliwe.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Adres</p>
                  <p className="mt-1 text-muted-foreground">
                    ul. Przykładowa 10, 30-000 Kraków
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Telefon</p>
                  <p className="mt-1 text-muted-foreground">+48 123 456 789</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-foreground">E-mail</p>
                  <p className="mt-1 text-muted-foreground">kontakt@fizjojasio.pl</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Godziny otwarcia</p>
                  <p className="mt-1 text-muted-foreground">
                    Pon–Pt: 8:00–20:00 · Sob: 9:00–14:00
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Form */}
          <AnimatedSection delay={0.15}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="rounded-2xl border border-border bg-white p-6 shadow-sm lg:p-8"
            >
              {/* Name */}
              <div className="mb-5">
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
                  Imię i nazwisko *
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Jan Kowalski"
                  {...register("name")}
                  className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-primary focus:ring-2 focus:ring-primary/10 ${
                    errors.name ? "border-red-400" : "border-border"
                  }`}
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-red-500">{errors.name.message}</p>
                )}
              </div>

              {/* Email */}
              <div className="mb-5">
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
                  E-mail *
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="jan@example.com"
                  {...register("email")}
                  className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-primary focus:ring-2 focus:ring-primary/10 ${
                    errors.email ? "border-red-400" : "border-border"
                  }`}
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-500">{errors.email.message}</p>
                )}
              </div>

              {/* Phone */}
              <div className="mb-5">
                <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-foreground">
                  Telefon
                </label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="+48 123 456 789"
                  {...register("phone")}
                  className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-primary focus:ring-2 focus:ring-primary/10 ${
                    errors.phone ? "border-red-400" : "border-border"
                  }`}
                />
                {errors.phone && (
                  <p className="mt-1.5 text-xs text-red-500">{errors.phone.message}</p>
                )}
              </div>

              {/* Message */}
              <div className="mb-6">
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
                  Wiadomość *
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Opisz swój problem lub zapytaj o dostępne terminy..."
                  {...register("message")}
                  className={`w-full resize-none rounded-xl border px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-primary focus:ring-2 focus:ring-primary/10 ${
                    errors.message ? "border-red-400" : "border-border"
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-500">{errors.message.message}</p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" ? (
                  <span className="inline-flex items-center gap-2">
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Wysyłanie...
                  </span>
                ) : (
                  "Wyślij wiadomość"
                )}
              </button>

              {/* Status messages */}
              {status === "success" && (
                <div className="mt-4 rounded-xl bg-green-50 p-4 text-center text-sm text-green-700">
                  ✓ Dziękujemy! Wiadomość została wysłana. Odezwiemy się wkrótce.
                </div>
              )}
              {status === "error" && (
                <div className="mt-4 rounded-xl bg-red-50 p-4 text-center text-sm text-red-700">
                  Wystąpił błąd. Spróbuj ponownie lub skontaktuj się telefonicznie.
                </div>
              )}
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
