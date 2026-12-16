import { CONTACT_EMAIL } from "../../contact";

import { budgets as portfolioBudgets } from "@/lib/portfolio";

const budgets = new Set<string>(portfolioBudgets);

export async function POST(request: Request) {
  const { SUPABASE_URL, SUPABASE_SECRET_KEY, RESEND_API_KEY } = process.env;
  const fromEmail = process.env.INQUIRY_FROM_EMAIL || process.env.BOOKING_FROM_EMAIL;
  if (!SUPABASE_URL || !SUPABASE_SECRET_KEY || !RESEND_API_KEY || !fromEmail) {
    return Response.json({ message: "Online enquiries are currently unavailable." }, { status: 503 });
  }

  const reader = request.body?.getReader();
  if (!reader) return Response.json({ message: "Project details are required." }, { status: 400 });
  let size = 0;
  const chunks: Uint8Array[] = [];
  let fields: Record<string, unknown>;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 16_384) {
        await reader.cancel();
        return Response.json({ message: "The enquiry is too large." }, { status: 413 });
      }
      chunks.push(value);
    }
    const parsed = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!parsed || Array.isArray(parsed) || typeof parsed !== "object") throw new Error("Invalid body");
    fields = parsed;
  } catch {
    return Response.json({ message: "The enquiry could not be read." }, { status: 400 });
  }

  if (fields.website !== undefined && fields.website !== "") return Response.json({ ok: true, reference: crypto.randomUUID() }, { status: 201 });

  const field = (key: string) => typeof fields[key] === "string" ? fields[key].trim() : "";
  const inquiry = {
    name: field("name"), email: field("email"), business: field("business"),
    budget: field("budget"), message: field("message"),
  };
  if (
    !inquiry.name || inquiry.name.length > 100 || inquiry.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email) ||
    inquiry.business.length > 150 || !budgets.has(inquiry.budget) ||
    inquiry.message.length < 10 || inquiry.message.length > 3000
  ) {
    return Response.json({ message: "Check the required fields, email, budget, and message length." }, { status: 400 });
  }

  // The write-only request does not return visitor details to the browser.
  const id = crypto.randomUUID();
  try {
    const response = await fetch(new URL("/rest/v1/inquiries", SUPABASE_URL), {
      method: "POST",
      headers: {
        apikey: SUPABASE_SECRET_KEY,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ id, ...inquiry }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) {
      console.error("Could not save portfolio enquiry", { status: response.status });
      return Response.json({ message: "Unable to save your enquiry. Please try again." }, { status: 503 });
    }
  } catch {
    return Response.json({ message: "Unable to confirm receipt. Please try again." }, { status: 503 });
  }

  try {
    const notification = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `portfolio-enquiry/${id}`,
      },
      body: JSON.stringify({
        from: fromEmail, to: [CONTACT_EMAIL], reply_to: inquiry.email,
        subject: "New portfolio enquiry",
        text: `Name: ${inquiry.name}\nEmail: ${inquiry.email}\nBusiness: ${inquiry.business}\nBudget: ${inquiry.budget}\n\n${inquiry.message}`,
      }),
      signal: AbortSignal.timeout(3000),
    });
    if (notification.ok) return Response.json({ ok: true, reference: id }, { status: 201 });
    console.error("Resend notification failed", { id, status: notification.status });
  } catch {
    console.error("Resend delivery could not be confirmed", { id });
  }
  return Response.json({ message: "Your enquiry was saved, but I could not confirm email delivery. Please email me directly so I can follow up." }, { status: 502 });
}
