"use client";

import { useState, type FormEvent } from "react";

export function EmailForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email || status === "submitting") return;

    setStatus("submitting");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) throw new Error("Failed");

      setStatus("success");
      setEmail("");
    } catch {
      setStatus("idle");
    }
  }

  if (status === "success") {
    return (
      <div className="flex items-center gap-3 max-w-md">
        <p className="text-[15px] text-gray-500 leading-relaxed">
          You&apos;re on the list. We&apos;ll be in touch.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md">
      <input
        type="email"
        required
        placeholder="Enter your work email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 px-4 py-3 rounded-lg border border-black/[0.08] bg-white text-[15px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:ring-offset-2 transition-shadow duration-150"
      />
      <button
        type="submit"
        disabled={status === "submitting"}
        className="px-6 py-3 bg-gray-900 text-white rounded-lg text-[15px] font-medium hover:bg-[#5B4BA0] transition-all duration-150 whitespace-nowrap disabled:opacity-60 hover:-translate-y-px"
      >
        {status === "submitting" ? "..." : "Join Early Access \u2192"}
      </button>
    </form>
  );
}
