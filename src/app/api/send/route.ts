import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { contactFormSchema } from "@/lib/validators";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Server-side validation
    const result = contactFormSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: "Nieprawidłowe dane formularza", details: result.error.flatten() },
        { status: 400 }
      );
    }

    const { name, email, phone, message } = result.data;

    await resend.emails.send({
      from: "FizjoJasio <onboarding@resend.dev>",
      to: [process.env.CONTACT_EMAIL || "kontakt@fizjojasio.pl"],
      replyTo: email,
      subject: `Nowa wiadomość od ${name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #7C6B8E;">Nowa wiadomość z formularza kontaktowego</h2>
          <hr style="border: 1px solid #E2E8F0;" />
          <p><strong>Imię i nazwisko:</strong> ${name}</p>
          <p><strong>E-mail:</strong> ${email}</p>
          ${phone ? `<p><strong>Telefon:</strong> ${phone}</p>` : ""}
          <p><strong>Wiadomość:</strong></p>
          <p style="background: #F8FAFB; padding: 16px; border-radius: 8px;">${message}</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "Nie udało się wysłać wiadomości" },
      { status: 500 }
    );
  }
}
