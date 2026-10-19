"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/data";

type Status = "idle" | "loading" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");

    // Bot honeypot — silently succeed
    if (company.trim()) {
      setStatus("success");
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2 || trimmedName.length > 100) {
      setStatus("error");
      setError("Please enter your name (at least 2 characters).");
      return;
    }

    if (!EMAIL_RE.test(trimmedEmail)) {
      setStatus("error");
      setError("Please enter a valid email address.");
      return;
    }

    if (trimmedMessage.length < 10 || trimmedMessage.length > 5000) {
      setStatus("error");
      setError("Please write a message (at least 10 characters).");
      return;
    }

    // Web3Forms free plan only allows client-side submits (access key is public by design).
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setStatus("error");
      setError(
        `Contact form is not configured yet. Please email me directly at ${site.email}.`,
      );
      return;
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          subject: `Portfolio inquiry from ${trimmedName}`,
          from_name: "Devang Sharma Portfolio",
        }),
      });

      const data = (await res.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!res.ok || !data.success) {
        setStatus("error");
        setError(data.message ?? "Could not send your message.");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setError("Network error. Please try again or email me directly.");
    }
  }

  if (status === "success") {
    return (
      <div
        className="border border-accent/30 bg-paper-elevated p-6 sm:p-8"
        role="status"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
          Message sent
        </p>
        <p className="mt-3 font-display text-xl font-bold tracking-tight text-ink">
          Thanks — I’ll get back to you soon.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Your note was delivered to my inbox. You can also reach me on LinkedIn
          meanwhile.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-accent underline-offset-4 hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      {/* Honeypot */}
      <div className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden>
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Name
          </span>
          <input
            type="text"
            name="name"
            required
            minLength={2}
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-2 w-full border border-line bg-paper-elevated px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-accent"
          />
        </label>

        <label className="block">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Email
          </span>
          <input
            type="email"
            name="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-2 w-full border border-line bg-paper-elevated px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-accent"
          />
        </label>
      </div>

      <label className="block">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          Message
        </span>
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about the role, project, or collaboration you have in mind…"
          className="mt-2 w-full resize-y border border-line bg-paper-elevated px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-accent"
        />
      </label>

      {status === "error" && error ? (
        <p className="text-sm text-red-700" role="alert">
          {error}{" "}
          <a
            href={`mailto:${site.email}`}
            className="font-semibold text-accent underline-offset-2 hover:underline"
          >
            Email me instead
          </a>
        </p>
      ) : null}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex w-fit items-center justify-center bg-ink px-7 py-3.5 text-sm font-semibold text-paper-elevated transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" ? "Sending…" : "Send message"}
        </button>
        <p className="text-xs text-muted">
          You’ll hear back at the email you provide.
        </p>
      </div>
    </form>
  );
}
