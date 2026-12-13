# Enterprise Architect Portfolio — Cloudflare Pages starter

A premium, responsive personal-brand portfolio with:
- Dark/light theme toggle (saved in local storage)
- Responsive navigation and layouts
- Capability, service, project, certification and testimonial sections
- Interactive project case-study modals and category filters
- Contact form backed by a Cloudflare Pages Function
- Email delivery through Resend
- Security headers

## 1. Update the content first

Edit `src/content.ts`:
- Replace `Your Name`, initials, email and LinkedIn URL.
- Review the 4.7+ experience figure. Update it to your accurate current experience.
- Replace all illustrative project descriptions with client-safe, accurate information.
- Replace testimonial placeholders only with genuine approved testimonials.
- Add verified certifications and verification URLs as desired.

The site deliberately uses editable starter content rather than inventing client outcomes or credentials.

## 2. Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev
```

The frontend works locally. To test the contact backend locally, use Wrangler Pages:

```bash
npm install -D wrangler
npx wrangler pages dev dist --compatibility-date=2026-12-12
```

Build first with `npm run build`. Create a local `.dev.vars` file (do not commit it):

```text
RESEND_API_KEY=re_your_key
CONTACT_TO=you@yourdomain.com
CONTACT_FROM=Portfolio <contact@yourdomain.com>
ALLOWED_ORIGIN=http://localhost:8788
```

Then visit the local Wrangler address (normally `http://localhost:8788`).

## 3. Deploy to Cloudflare Pages — Git integration (recommended)

1. Create a GitHub repository and push this project.
2. Sign in to Cloudflare Dashboard.
3. Go to **Workers & Pages → Create → Pages → Connect to Git**.
4. Authorize GitHub and select the repository.
5. Configure:
   - Framework preset: **None** (or Vite if offered)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: `/`
6. Deploy. Cloudflare Pages will build the Vite app and publish `dist`.
7. Every push to the production branch triggers a new deployment. Pull requests can create preview deployments.

The `functions/api/contact.ts` file is deployed automatically as `/api/contact`. Keep the `functions` folder at the repository root, not inside `public` or `src`.

## 4. Configure contact-form backend

The backend uses Resend to deliver enquiry emails. This avoids putting an email provider key in browser code.

1. Create a Resend account and verify a domain you control.
2. Create an API key with the minimum permissions needed to send mail.
3. In Cloudflare, open your Pages project → **Settings → Variables and Secrets**.
4. Add these as **Secrets** (not plain-text variables):
   - `RESEND_API_KEY` = your Resend API key
5. Add these as environment variables:
   - `CONTACT_TO` = your receiving email address
   - `CONTACT_FROM` = a sender identity on your verified domain, e.g. `Portfolio <contact@yourdomain.com>`
   - `ALLOWED_ORIGIN` = your production origin, e.g. `https://yourdomain.com`
6. Add the same values to the **Preview** environment if you want the contact form enabled on preview deployments.
7. Redeploy after changing environment settings.

For production, verify the sending domain in Resend and use a sender address on that domain. Never put the Resend key in `src`, `content.ts`, `VITE_` variables or any committed file.

## 5. Add your custom domain

1. Buy a domain from a registrar.
2. In the Cloudflare Pages project, open **Custom domains → Set up a custom domain**.
3. Enter the domain and follow the DNS instructions. If the domain's DNS is already on Cloudflare, the records can generally be configured automatically.
4. Set the apex domain and/or `www` hostname, then choose one canonical version and redirect the other.
5. Wait for DNS and TLS certificate provisioning.

The Pages hosting tier may be free, but domain registration/renewal and any paid email or third-party services are separate costs. Free-plan limits and terms can change; review Cloudflare's current pricing before relying on it commercially.

## 6. Quarterly update workflow

1. Edit `src/content.ts` for projects, skills, certifications, metrics and testimonials.
2. Test locally with `npm run dev`.
3. Run `npm run build`.
4. Commit and push to the production branch.
5. Cloudflare automatically builds and deploys the update.

## Architecture overview

- Frontend: React + TypeScript + Vite, static assets served by Cloudflare Pages.
- Backend: Cloudflare Pages Function at `functions/api/contact.ts`.
- Email: Resend API, invoked server-side only.
- Content: `src/content.ts` for simple quarterly edits.
- No database is required for this first version. Enquiries are delivered to your email.

## Production hardening before public launch

This is a strong starter, not a completed security/compliance review. Before advertising broadly:
- Add Cloudflare Turnstile verification to the contact form and validate its token server-side.
- Add rate limiting (e.g. Cloudflare rate limiting/WAF or a Durable Object-based limiter) to `/api/contact`.
- Consider a privacy notice and consent wording appropriate to your jurisdiction.
- Add a custom 404 page, sitemap.xml, robots.txt, canonical URL and verified Open Graph image.
- Replace placeholder testimonials and project content.
- Check accessibility, keyboard navigation, contrast and mobile behaviour.
- Do not publish client names, diagrams, screenshots, data or architecture without authorization.