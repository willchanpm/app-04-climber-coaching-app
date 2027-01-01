import { createHash } from "node:crypto";

const email = /^[A-Za-z0-9_+.'%-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,63}$/;
export function configuration() {
  const from = process.env.BOOKING_FROM_EMAIL?.trim();
  const to = process.env.BOOKING_TO_EMAIL?.trim();
  const key = process.env.RESEND_API_KEY?.trim();
  return from && to && key && email.test(from) && email.test(to)
    ? { from, to, key }
    : null;
}
export function brisbaneToday() {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Australia/Brisbane",
  }).format(new Date());
}

// Best effort within a warm function. Resend also deduplicates retries across instances.
const attempts = new Map<string, number>();
function allowed(ip: string, address: string) {
  const now = Date.now();
  for (const [key, expires] of attempts)
    if (expires <= now) attempts.delete(key);
  const recipient = "email:" + address.toLowerCase();
  if (attempts.has(ip) || attempts.has(recipient) || attempts.size >= 5000)
    return false;
  attempts.set(ip, now + 15000);
  attempts.set(recipient, now + 60000);
  return true;
}

export async function submitBooking(request: Request) {
  const fail = (status: number, error: string) =>
    Response.json({ error }, { status });
  const config = configuration();
  if (!config)
    return fail(
      503,
      "Online requests are unavailable. Please try again later.",
    );
  // Next may use an internal hostname for request.url behind a proxy.
  const origin = request.headers.get("origin");
  const host = request.headers.get("host") ?? new URL(request.url).host;
  if (
    request.headers.get("content-type")?.split(";")[0] !== "application/json" ||
    (origin && origin !== "https://" + host && origin !== "http://" + host)
  )
    return fail(403, "Please use the booking form.");
  const invalid = () =>
    fail(400, "Check your name, email, preferred date and goals.");
  if (Number(request.headers.get("content-length")) > 16384) return invalid();
  const data = await request.json().catch(() => null);
  if (!data || data.website) return invalid();
  const field = (key: string) =>
    typeof data[key] === "string" ? data[key].trim() : "";
  const name = field("name"),
    address = field("email"),
    date = field("preferred_date"),
    goals = field("goals");
  if (
    !name ||
    name.length > 100 ||
    /[\r\n]/.test(name) ||
    address.length > 254 ||
    !email.test(address) ||
    !goals ||
    goals.length > 2000 ||
    !/^\d{4}-\d\d-\d\d$/.test(date) ||
    date < brisbaneToday() ||
    !Number.isFinite(Date.parse(date)) ||
    new Date(date).toISOString().slice(0, 10) !== date
  )
    return invalid();
  const ip =
    request.headers.get("x-vercel-forwarded-for") ||
    request.headers.get("x-real-ip") ||
    "local";
  if (!allowed(ip, address))
    return fail(429, "Please wait a minute before trying again.");
  const { key, from, to } = config;
  const sender = "Will Chan Climbing <" + from + ">";
  const body = JSON.stringify([
    {
      from: sender,
      to: [to],
      reply_to: address,
      subject: "Climbing session request · " + date,
      text: [
        "Name: " + name,
        "Email: " + address,
        "Preferred date (Brisbane): " + date,
        "",
        "Climbing goals",
        goals,
      ].join("\n"),
    },
    {
      from: sender,
      to: [address],
      subject: "Your climbing session request",
      text:
        "Thanks for getting in touch. I’ve received your request for " +
        date +
        " (Brisbane time). I’ll email you to arrange a time. Your session isn’t confirmed yet.\n\nWill Chan",
    },
  ]);
  try {
    const response = await fetch("https://api.resend.com/emails/batch", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
        "Idempotency-Key":
          "coaching-" + createHash("sha256").update(body).digest("hex"),
      },
      body,
      signal: AbortSignal.timeout(10000),
    });
    if (response.ok) {
      const result = await response.json();
      if (
        result.data?.length === 2 &&
        result.data.every((item: { id: string }) => item.id)
      )
        return Response.json({ ok: true });
    }
    console.error("Booking batch rejected", response.status);
  } catch {
    console.error("Booking email service unavailable");
  }
  return fail(
    502,
    "We couldn’t confirm your request. Please wait a minute and try again.",
  );
}
