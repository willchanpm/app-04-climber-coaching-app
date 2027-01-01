"use client";

import { sessions } from "../sessions";
import { useEffect, useState } from "react";

export default function BookingForm({
  available,
  today,
}: {
  available: boolean;
  today: string;
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    preferred_date: "",
    goals: "",
  });
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("focus");
    const session = sessions.find((s) => s.id === id);
    if (session)
      setFormData((prev) =>
        prev.goals ? prev : { ...prev, goals: session.goal },
      );
  }, []);
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending || !available) return;
    setPending(true);
    setError("");
    try {
      const website = new FormData(e.currentTarget).get("website");
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, website }),
      });
      const result = await response.json();
      if (response.ok && result.ok) setSent(true);
      else setError(result.error || "Please try again later.");
    } catch {
      setError(
        "We couldn’t confirm your request. Check your connection and try again.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-white mb-8">
        Request a climbing session
      </h1>

      <div className="bg-gray-800 rounded-lg shadow-xl p-6 mb-8">
        {sent ? (
          <div role="status">
            <h2 className="text-xl font-bold mb-2">Request sent</h2>
            <p>
              Thanks, {formData.name}. I’ll email you to arrange a time. Your
              session isn’t confirmed yet.
            </p>
          </div>
        ) : (
          <>
            <p className="mb-6">
              {available
                ? "Choose a preferred date in Brisbane. I’ll follow up by email to confirm a time."
                : "Online requests are currently unavailable. You can still explore the form."}
            </p>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div aria-hidden="true" className="absolute -left-[10000px]">
                <input
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-label="Leave blank"
                />
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-300 mb-1"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    maxLength={100}
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="block w-full rounded-md bg-gray-700 border-gray-600 text-white shadow-sm focus:border-green-500 focus:ring-green-500 focus:ring-opacity-50 transition-all duration-200"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-300 mb-1"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    maxLength={254}
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="block w-full rounded-md bg-gray-700 border-gray-600 text-white shadow-sm focus:border-green-500 focus:ring-green-500 focus:ring-opacity-50 transition-all duration-200"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="preferred_date"
                  className="block text-sm font-medium text-gray-300 mb-1"
                >
                  Preferred Date
                </label>
                <input
                  type="date"
                  id="preferred_date"
                  min={today}
                  required
                  value={formData.preferred_date}
                  onChange={(e) =>
                    setFormData({ ...formData, preferred_date: e.target.value })
                  }
                  className="block w-full rounded-md bg-gray-700 border-gray-600 text-white shadow-sm focus:border-green-500 focus:ring-green-500 focus:ring-opacity-50 transition-all duration-200"
                />
              </div>

              <div>
                <label
                  htmlFor="goals"
                  className="block text-sm font-medium text-gray-300 mb-1"
                >
                  Your Climbing Goals
                </label>
                <textarea
                  id="goals"
                  maxLength={2000}
                  required
                  rows={4}
                  value={formData.goals}
                  onChange={(e) =>
                    setFormData({ ...formData, goals: e.target.value })
                  }
                  className="block w-full rounded-md bg-gray-700 border-gray-600 text-white shadow-sm focus:border-green-500 focus:ring-green-500 focus:ring-opacity-50 transition-all duration-200"
                  placeholder="Tell me about your climbing experience and what you'd like to achieve..."
                />
              </div>

              <button
                type="submit"
                disabled={pending || !available}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-md text-sm font-medium text-white bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 transition-all duration-200"
              >
                {pending
                  ? "Sending…"
                  : available
                    ? "Send request"
                    : "Requests unavailable"}
              </button>
              {error && <p role="alert">{error}</p>}
            </form>
          </>
        )}
      </div>
    </div>
  );
}
