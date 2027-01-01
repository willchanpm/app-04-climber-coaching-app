// node --experimental-strip-types --test tests/booking.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { submitBooking } from "../src/lib/booking.ts";

test("booking validates before sending and only confirms an accepted pair", async (t) => {
  const form = {
    name: "Test",
    email: "test@example.invalid",
    goals: "Footwork",
    preferred_date: "2099-12-31",
  };
  const submit = (extra = {}, ip = "a", origin = "https://example.org") =>
    submitBooking(
      new Request("https://example.org/api/booking", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          origin,
          "x-real-ip": ip,
        },
        body: JSON.stringify({ ...form, ...extra }),
      }),
    );
  const send = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ data: [{ id: "one" }, { id: "two" }] }),
  );
  process.env.RESEND_API_KEY = "";
  assert.equal((await submit()).status, 503);
  Object.assign(process.env, {
    RESEND_API_KEY: "dummy",
    BOOKING_FROM_EMAIL: "from@example.invalid",
    BOOKING_TO_EMAIL: "owner@example.invalid",
  });
  for (const extra of [
    { name: " " },
    { goals: " " },
    { website: "spam" },
    { preferred_date: "2099-02-30" },
    { preferred_date: "2000-01-01" },
    { email: "a@b.com,another@example.com" },
  ])
    assert.equal((await submit(extra)).status, 400);
  assert.equal((await submit({}, "a", "https://other.example")).status, 403);
  assert.equal(send.mock.callCount(), 0);
  assert.equal((await submit()).status, 200);
  const [url, options] = send.mock.calls[0].arguments;
  assert.equal(url, "https://api.resend.com/emails/batch");
  assert.ok(options.headers["Idempotency-Key"]);
  const [owner, receipt] = JSON.parse(options.body);
  assert.deepEqual(owner.to, ["owner@example.invalid"]);
  assert.equal(owner.reply_to, form.email);
  assert.ok(owner.text.includes(form.goals));
  assert.deepEqual(receipt.to, [form.email]);
  assert.ok(!receipt.text.includes(form.goals));
  assert.equal((await submit()).status, 429);
  assert.equal(send.mock.callCount(), 1);
  send.mock.mockImplementation(async () => new Response(null, { status: 401 }));
  assert.equal(
    (await submit({ email: "second@example.invalid" }, "b")).status,
    502,
  );
});
