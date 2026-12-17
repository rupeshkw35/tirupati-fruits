"use server";

import nodemailer from "nodemailer";
import { z } from "zod";
import content from "@/content.json";

const singleLine = z.string().trim().min(1).max(120).regex(/^[^\r\n]+$/);
const quoteSchema = z.object({
  name: singleLine,
  phone: z.string().trim().max(30)
    .regex(/^\+?[\d ().-]+$/)
    .refine((phone) => /^\d{7,15}$/.test(phone.replace(/\D/g, ""))),
  email: z.union([z.literal(""), z.email().max(254)]),
  fruit: z.enum([
    "",
    ...content.catalog.items.map((item) => `${item.name} (${item.variety})`),
  ]),
  quantity: singleLine,
  message: z.string().trim().max(2000),
});

export type QuoteResult = "sent" | "invalid" | "failed";

export async function sendQuoteRequest(
  input: z.input<typeof quoteSchema>
): Promise<QuoteResult> {
  const quote = quoteSchema.safeParse(input);
  if (!quote.success) return "invalid";

  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_APP_PASSWORD?.replace(/\s/g, "");
  if (!user || !pass) {
    console.error("Quote form SMTP credentials are missing.");
    return "failed";
  }

  const { name, phone, email, fruit, quantity, message } = quote.data;
  try {
    const transport = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });

    await transport.sendMail({
      from: { name: "Tirupati Fruits", address: user },
      to: user,
      replyTo: email || undefined,
      subject: `Wholesale quote request from ${name}`,
      text: [
        `Name / Business: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email || "Not provided"}`,
        `Fruit: ${fruit || "Not specified"}`,
        `Estimated quantity: ${quantity}`,
        "",
        "Additional requirements",
        message || "None",
      ].join("\n"),
    });
    return "sent";
  } catch (error) {
    const code = error instanceof Error && "code" in error ? error.code : "unknown";
    console.error("Quote request could not be sent.", code);
    return "failed";
  }
}
