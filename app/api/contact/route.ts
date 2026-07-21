import { NextResponse } from "next/server";
import { Resend } from "resend";

import { siteConfig } from "@/data/site";
import { escapeHtml } from "@/lib/utils";
import { contactSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please fix the highlighted fields.",
        details: parsed.error.flatten().fieldErrors
      },
      { status: 422 }
    );
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const verified = await verifyTurnstile(turnstileSecret, parsed.data.turnstileToken);
    if (!verified) {
      return NextResponse.json(
        { error: "Spam protection failed. Please try again." },
        { status: 403 }
      );
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL || siteConfig.email;
  const from = process.env.CONTACT_FROM || "ShubhamDas.com <notifications@shubhamdas.com>";

  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Email is not configured yet. Please add RESEND_API_KEY or email contact@shubhamdas.com directly."
      },
      { status: 503 }
    );
  }

  const resend = new Resend(apiKey);
  const data = parsed.data;
  const subject = `Audit request: ${data.company} - ${data.service}`;
  const text = [
    `Name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Company/Product: ${data.company}`,
    `Product URL: ${data.productUrl}`,
    `Product stage: ${data.productStage}`,
    `Service: ${data.service}`,
    `Platforms: ${data.platforms}`,
    `Deadline: ${data.deadline || "Not provided"}`,
    "",
    "What should be tested:",
    data.whatToTest,
    "",
    "Key flow:",
    data.keyFlow,
    "",
    "Additional details:",
    data.details || "Not provided"
  ].join("\n");

  const html = `
    <div style="font-family:Arial,sans-serif;color:#0f172a;line-height:1.6">
      <h1 style="font-size:22px">New audit request</h1>
      <p><strong>Name:</strong> ${escapeHtml(data.fullName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p><strong>Company/Product:</strong> ${escapeHtml(data.company)}</p>
      <p><strong>Product URL:</strong> ${escapeHtml(data.productUrl)}</p>
      <p><strong>Product stage:</strong> ${escapeHtml(data.productStage)}</p>
      <p><strong>Service:</strong> ${escapeHtml(data.service)}</p>
      <p><strong>Platforms:</strong> ${escapeHtml(data.platforms)}</p>
      <p><strong>Deadline:</strong> ${escapeHtml(data.deadline || "Not provided")}</p>
      <h2 style="font-size:16px;margin-top:24px">What should be tested?</h2>
      <p>${escapeHtml(data.whatToTest)}</p>
      <h2 style="font-size:16px;margin-top:24px">Key user flow</h2>
      <p>${escapeHtml(data.keyFlow)}</p>
      <h2 style="font-size:16px;margin-top:24px">Additional details</h2>
      <p>${escapeHtml(data.details || "Not provided")}</p>
    </div>
  `;

  try {
    await resend.emails.send({
      from,
      to,
      replyTo: data.email,
      subject,
      text,
      html
    });
  } catch {
    return NextResponse.json(
      { error: "Email delivery failed. Please retry or email contact@shubhamdas.com directly." },
      { status: 502 }
    );
  }

  return NextResponse.json({
    message: "Thanks. Your audit request has been sent. Shubham will reply by email."
  });
}

async function verifyTurnstile(secret: string, token?: string) {
  if (!token) return false;

  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token })
    });
    const result = (await response.json()) as { success?: boolean };
    return Boolean(result.success);
  } catch {
    return false;
  }
}
