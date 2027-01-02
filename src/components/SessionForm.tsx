"use client";

import { useState } from "react";
import { ClimbSession } from "@/types";

export default function SessionForm({
  climbId,
  onAddSession,
}: {
  climbId: string;
  onAddSession: (session: Omit<ClimbSession, "id">) => void;
}) {
  const [form, setForm] = useState<{
    notes: string;
    status: "in progress" | "sent";
    date: string;
  }>({
    notes: "",
    status: "in progress",
    date: new Date().toLocaleDateString("sv-SE", {
      timeZone: "Australia/Brisbane",
    }),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddSession({ ...form, climbId });
    setForm({
      notes: "",
      status: "in progress",
      date: new Date().toLocaleDateString("sv-SE", {
        timeZone: "Australia/Brisbane",
      }),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 session-entry">
      <textarea
        placeholder="Notes"
        value={form.notes}
        onChange={(e) => setForm({ ...form, notes: e.target.value })}
        className="input-field mb-4"
      />
      <div className="climb-status" role="group" aria-label="Climb status">
        {(["in progress", "sent"] as const).map((status) => (
          <button
            type="button"
            key={status}
            aria-pressed={form.status === status}
            onClick={() => setForm({ ...form, status })}
          >
            {status === "sent" ? "Sent" : "In progress"}
          </button>
        ))}
      </div>
      <input
        type="date"
        required
        aria-label="Session date"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
        className="input-field mb-4"
      />
      <button type="submit" className="btn-primary">
        Add Session
      </button>
    </form>
  );
}
