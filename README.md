# Portfolio — Uday Maddheshiya

A Next.js (App Router) portfolio site with a working, database-free contact form.

## Stack

- Next.js 16 (App Router) + React 19
- Tailwind CSS
- Deployed on Vercel

## Project structure (relevant additions)

```
app/
  api/
    contact/
      route.ts        # Serverless API route that emails contact form submissions
  contact/
    page.tsx           # Contact form UI (posts to /api/contact)
  services/
    page.tsx           # "Services / What I Offer" page
```

## Contact form — how it works

There is **no database**. When someone submits the contact form:

1. The form (`app/contact/page.tsx`) `POST`s `{ name, email, message }` as JSON to `/api/contact`.
2. The API route (`app/api/contact/route.ts`) validates the input with `zod`, checks a hidden honeypot field to filter out simple bots, and applies a small best-effort in-memory rate limit.
3. It sends the message as an email via SMTP (using `nodemailer`) directly to your inbox. The visitor's email is set as the `reply-to` address, so you can just hit "Reply" in your mail client.
4. Nothing is stored anywhere — if the email send fails, the visitor sees an error and is asked to try again or email you directly.

No email credentials or API keys are ever sent to the browser — all of that lives in server-side environment variables and is only used inside the API route, which runs on the server.

## Required environment variables

Copy `.env.example` to `.env.local` for local development, and add the same variables in **Vercel → Project Settings → Environment Variables** for production.

| Variable | Required | Description |
|---|---|---|
| `SMTP_HOST` | Yes | SMTP server hostname, e.g. `smtp.gmail.com` |
| `SMTP_PORT` | Yes | SMTP port — `587` (STARTTLS) or `465` (SSL) |
| `SMTP_USER` | Yes | The email account used to send mail (e.g. your Gmail address) |
| `SMTP_PASS` | Yes | The SMTP password — for Gmail this must be an **App Password**, not your normal password |
| `CONTACT_TO_EMAIL` | No | Inbox that receives submissions. Defaults to `SMTP_USER` if omitted |

### Getting a Gmail App Password (recommended, simplest option)

1. Turn on 2-Step Verification: <https://myaccount.google.com/security>
2. Create an app password: <https://myaccount.google.com/apppasswords>
3. Name it something like "Portfolio Contact Form" and copy the generated 16-character password.
4. Use that as `SMTP_PASS` (with `SMTP_USER` set to the same Gmail address).

You can swap in any other SMTP provider (Zoho, Outlook, a transactional email service like Resend/SendGrid's SMTP endpoint, etc.) by changing `SMTP_HOST` / `SMTP_PORT` and using that provider's credentials — the code doesn't assume Gmail specifically.

## Local development

```bash
npm install
cp .env.example .env.local   # then fill in real values
npm run dev
```

Visit `http://localhost:3000/contact` and submit the form to test end-to-end email delivery.

## Deploying to Vercel

1. Push these changes to the `portfolio_fronend` GitHub repo.
2. In Vercel, open the project (or import the repo if it isn't already connected).
3. Go to **Settings → Environment Variables** and add `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and optionally `CONTACT_TO_EMAIL` (for both **Production** and **Preview** environments if you want previews to also send mail).
4. Deploy (or trigger a redeploy so the new environment variables take effect).
5. Test the live `/contact` page once deployed.

No extra Vercel configuration, database, or separate backend service is needed — `app/api/contact/route.ts` deploys automatically as a serverless function alongside the rest of the site.

## What's new in this update

- **Services / What I Offer**: a new `/services` page (plus a homepage preview section and nav link) positioning the portfolio around AI website generation, custom AI agents, workflow automation, full-stack development, ML pipeline integration, and technical consulting.
- **Working contact form backend**: `/api/contact` sends form submissions straight to your email via SMTP — no database, nothing stored.
- Existing pages, styling, and functionality are otherwise unchanged.
