"use client";

import { useState } from "react";
import { createClient } from "../lib/supabase/client";

export default function WaitlistSection() {
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleJoinWaitlist(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!email.trim()) {
      setStatus("Please enter your email.");
      return;
    }

    setLoading(true);
    setStatus("");

    const { error } = await supabase.from("waitlist").insert({
      email: email.trim().toLowerCase(),
    });

    if (error) {
      if (error.code === "23505") {
        setStatus("You are already on the waitlist.");
      } else {
        setStatus(error.message);
      }

      setLoading(false);
      return;
    }

    setStatus("You joined the SynapCircuit waitlist successfully.");
    setEmail("");
    setLoading(false);
  }

  return (
    <section id="waitlist" className="section-padding bg-[var(--bg)]">
      <div className="container-custom">
        <div className="rounded-[32px] border border-[var(--border)] bg-[var(--card)] p-8 text-center md:p-12">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.12em] text-[var(--primary)]">
            Join Waitlist
          </p>

          <h2 className="mx-auto max-w-3xl text-4xl font-black tracking-[-0.055em] text-white md:text-5xl">
            Be part of the AI-native PCB engineering future.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[var(--muted)]">
            Join the early access list for SynapCircuit updates, beta access,
            and product launch announcements.
          </p>

          <form
            onSubmit={handleJoinWaitlist}
            className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="min-h-12 flex-1 rounded-full border border-[var(--border)] bg-white/10 px-5 text-white outline-none placeholder:text-slate-300 focus:border-[var(--primary)]"
            />

            <button
              type="submit"
              disabled={loading}
              className="rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-black text-[#06211b] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Joining..." : "Join Waitlist"}
            </button>
          </form>

          {status && (
            <p className="mx-auto mt-5 max-w-xl rounded-2xl border border-white/10 bg-white/5 p-3 text-sm font-semibold text-slate-100">
              {status}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}