import { NextResponse } from "next/server"
import nodemailer from "nodemailer"
import { z } from "zod"

// This route sends email via SMTP (nodemailer), so it needs the Node.js runtime,
// not the Edge runtime.
export const runtime = "nodejs"

// ---- Validation -----------------------------------------------------------

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(100, "Name is too long"),
  email: z.string().trim().email("Invalid email address").max(200),
  message: z.string().trim().min(10, "Message is too short").max(5000, "Message is too long"),
  // Honeypot field: real users never see or fill this (see contact/page.tsx).
  // Bots that auto-fill every input will populate it, so we quietly drop those.
  company: z.string().max(200).optional().default(""),
})

// ---- Very small in-memory rate limiter -------------------------------------
// NOTE: Serverless functions are stateless and may run on different instances
// between requests, so this only throttles bursts hitting the *same* warm
// instance. It is a best-effort spam speed bump, not a security boundary.
// (There is no database in this project by design — see task requirements.)

const RATE_LIMIT_WINDOW_MS = 60_000 // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 5

const requestLog = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const timestamps = (requestLog.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS)
  timestamps.push(now)
  requestLog.set(ip, timestamps)

  // Prevent unbounded memory growth on a long-lived warm instance.
  if (requestLog.size > 5000) {
    requestLog.clear()
  }

  return timestamps.length > RATE_LIMIT_MAX_REQUESTS
}

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for")
  if (forwardedFor) return forwardedFor.split(",")[0].trim()
  return request.headers.get("x-real-ip") ?? "unknown"
}

// ---- Mailer -----------------------------------------------------------------

function getTransporter() {
  const host = process.env.SMTP_HOST
  const port = Number(process.env.SMTP_PORT ?? 587)
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS

  if (!host || !user || !pass) {
    throw new Error(
      "Missing SMTP configuration. Set SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS as environment variables.",
    )
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // true for port 465 (SSL), false for 587/25 (STARTTLS)
    auth: { user, pass },
  })
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

// ---- Handler ------------------------------------------------------------

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request)
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { success: false, error: "Too many requests. Please try again in a minute." },
        { status: 429 },
      )
    }

    let body: unknown
    try {
      body = await request.json()
    } catch {
      return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 })
    }

    const parsed = contactSchema.safeParse(body)
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message ?? "Invalid input."
      return NextResponse.json({ success: false, error: firstIssue }, { status: 400 })
    }

    const { name, email, message, company } = parsed.data

    // Honeypot tripped -> silently pretend success so bots don't learn anything,
    // but skip actually sending an email.
    if (company && company.length > 0) {
      return NextResponse.json({ success: true })
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER
    if (!toEmail) {
      throw new Error("Missing CONTACT_TO_EMAIL (or SMTP_USER) environment variable.")
    }

    const transporter = getTransporter()

    await transporter.sendMail({
      from: `"Portfolio Contact Form" <${process.env.SMTP_USER}>`,
      to: toEmail,
      replyTo: email,
      subject: `New portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6;">
          <h2>New message from your portfolio site</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json(
      { success: false, error: "Something went wrong while sending your message. Please try again later." },
      { status: 500 },
    )
  }
}
