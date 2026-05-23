"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../lib/supabase/client";

type AuthFormProps = {
  mode: "login" | "signup";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const supabase = createClient();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleEmailAuth(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        router.push("/editor");
        router.refresh();
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: name,
            },
          },
        });

        if (error) throw error;

        router.push("/editor");
        router.refresh();
      }
    } catch (error) {
      if (error instanceof Error) {
        setMessage(error.message);
      } else {
        setMessage("Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleOAuth(provider: "google" | "github") {
    setLoading(true);
    setMessage("");

    try {
      const origin = window.location.origin;

      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${origin}/auth/callback`,
        },
      });

      if (error) {
        setMessage(error.message);
        setLoading(false);
      }
    } catch (error) {
      if (error instanceof Error) {
        setMessage(error.message);
      } else {
        setMessage("OAuth login failed.");
      }

      setLoading(false);
    }
  }

  return (
    <div className="rounded-[28px] border border-[var(--border)] bg-white/10 p-7 shadow-2xl backdrop-blur-md">
      <p className="mb-3 text-sm font-black uppercase tracking-[0.12em] text-[var(--primary)]">
        {mode === "login" ? "Login" : "Signup"}
      </p>

      <h1 className="text-3xl font-black tracking-tight">
        {mode === "login" ? "Welcome back." : "Create your account."}
      </h1>

      <p className="mt-3 leading-7 text-[var(--muted)]">
        {mode === "login"
          ? "Login to open your SynapCircuit AI PCB editor."
          : "Start generating PCB systems from natural language prompts."}
      </p>

      <form onSubmit={handleEmailAuth} className="mt-7 space-y-4">
        {mode === "signup" && (
          <div>
            <label className="mb-2 block text-sm font-bold text-[var(--muted)]">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Aditya Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-2xl border border-[var(--border)] bg-white/10 px-4 py-3 text-white outline-none placeholder:text-slate-300 focus:border-[var(--primary)]"
            />
          </div>
        )}

        <div>
          <label className="mb-2 block text-sm font-bold text-[var(--muted)]">
            Email
          </label>

          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-2xl border border-[var(--border)] bg-white/10 px-4 py-3 text-white outline-none placeholder:text-slate-300 focus:border-[var(--primary)]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-[var(--muted)]">
            Password
          </label>

          <input
            type="password"
            placeholder={mode === "login" ? "••••••••" : "Create password"}
            value={password}
            required
            minLength={6}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-2xl border border-[var(--border)] bg-white/10 px-4 py-3 text-white outline-none placeholder:text-slate-300 focus:border-[var(--primary)]"
          />
        </div>

        {message && (
          <p className="rounded-2xl border border-white/10 bg-white/10 p-3 text-sm text-slate-100">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full justify-center rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-black text-[#06211b] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading
            ? "Please wait..."
            : mode === "login"
            ? "Continue to Editor"
            : "Create Account"}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
          or
        </span>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      <div className="space-y-3">
        <button
          type="button"
          onClick={() => handleOAuth("google")}
          disabled={loading}
          className="flex w-full items-center justify-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-black text-white hover:bg-white/10 disabled:opacity-60"
        >
          Continue with Google
        </button>

        <button
          type="button"
          onClick={() => handleOAuth("github")}
          disabled={loading}
          className="flex w-full items-center justify-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-black text-white hover:bg-white/10 disabled:opacity-60"
        >
          <span className="text-lg">⌘</span>
          Continue with GitHub
        </button>
      </div>
    </div>
  );
}