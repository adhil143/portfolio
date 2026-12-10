import nodemailer from "nodemailer";
import { PERSONAL_INFO } from "@/data/portfolio";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // honeypot
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitize(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return Response.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Honeypot anti-bot check
  if (body.website && body.website.trim().length > 0) {
    return Response.json({ ok: true, message: "Received." }, { status: 200 });
  }

  const name = sanitize(body.name, 100);
  const email = sanitize(body.email, 160);
  const subject = sanitize(body.subject, 160);
  const message = sanitize(body.message, 4000);

  if (name.length < 2) {
    return Response.json(
      { ok: false, error: "Please enter your name (at least 2 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return Response.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (subject.length < 3) {
    return Response.json(
      { ok: false, error: "Please provide a short subject." },
      { status: 400 }
    );
  }

  if (message.length < 10) {
    return Response.json(
      { ok: false, error: "Message should be at least 10 characters long." },
      { status: 400 }
    );
  }

  const recipientEmail =
    process.env.CONTACT_TO_EMAIL || PERSONAL_INFO.contact.email;

  // Option 1: Resend API (recommended on Vercel)
  if (process.env.RESEND_API_KEY) {
    try {
      const fromAddress =
        process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [recipientEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error("Resend delivery error:", errText);
        return Response.json(
          {
            ok: false,
            error: "Email service rejected the request. Please try emailing directly.",
          },
          { status: 502 }
        );
      }

      return Response.json(
        { ok: true, message: "Your message has been delivered successfully." },
        { status: 200 }
      );
    } catch (err) {
      console.error("Resend request failed:", err);
      return Response.json(
        { ok: false, error: "Failed to deliver message. Please try again later." },
        { status: 502 }
      );
    }
  }

  // Option 2: Nodemailer SMTP
  if (
    process.env.SMTP_HOST &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS
  ) {
    try {
      const port = Number(process.env.SMTP_PORT || "587");
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure: port === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.SMTP_FROM || `"Adhil Portfolio" <${process.env.SMTP_USER}>`,
        to: recipientEmail,
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      });

      return Response.json(
        { ok: true, message: "Your message has been sent successfully." },
        { status: 200 }
      );
    } catch (err) {
      console.error("SMTP delivery error:", err);
      return Response.json(
        { ok: false, error: "Unable to send via mail server. Please email directly." },
        { status: 502 }
      );
    }
  }

  // Neither Resend nor SMTP configured yet
  return Response.json(
    {
      ok: false,
      configured: false,
      error:
        "Email delivery credentials are not configured on this server yet. Use the direct email button below to send via your mail app.",
    },
    { status: 503 }
  );
}

