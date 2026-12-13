interface Env {
  RESEND_API_KEY: string;
  CONTACT_TO: string;
  CONTACT_FROM: string;
  ALLOWED_ORIGIN?: string;
}
interface ContactBody {
  name?: string; email?: string; company?: string; service?: string;
  message?: string; website?: string;
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  const origin = request.headers.get("Origin");
  const allowed = env.ALLOWED_ORIGIN;
  if (allowed && origin && new URL(origin).origin !== new URL(allowed).origin) {
    return json({ error: "Request origin not allowed." }, 403);
  }
  if (!env.RESEND_API_KEY || !env.CONTACT_TO || !env.CONTACT_FROM) {
    return json({ error: "Contact form is not configured yet. Please email directly." }, 503);
  }

  let body: ContactBody;
  try { body = await request.json() as ContactBody; }
  catch { return json({ error: "Invalid request body." }, 400); }

  // Honeypot: silently accept automated submissions without sending mail.
  if (clean(body.website, 200)) return json({ ok: true });

  const name = clean(body.name, 100);
  const email = clean(body.email, 254);
  const company = clean(body.company, 120);
  const service = clean(body.service, 120);
  const message = clean(body.message, 4000);

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 20) {
    return json({ error: "Please provide a valid name, email and a message of at least 20 characters." }, 400);
  }

  const text = [
    "New portfolio project enquiry",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Organization: ${company || "Not provided"}`,
    `Service: ${service || "Not specified"}`,
    "",
    "Project details:",
    message
  ].join("\n");

  const mail = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Authorization": `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.CONTACT_FROM,
      to: [env.CONTACT_TO],
      reply_to: email,
      subject: `Portfolio enquiry: ${service || "New project"} — ${name}`,
      text
    })
  });

  if (!mail.ok) {
    // Do not expose provider response or secrets to the browser.
    console.error("Contact email provider returned an error", mail.status);
    return json({ error: "Your enquiry could not be sent right now. Please email directly." }, 502);
  }
  return json({ ok: true });
};
