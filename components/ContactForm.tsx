"use client";

import { useState, type FormEvent } from "react";

const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type State = "idle" | "sending" | "sent" | "error";

export default function ContactForm({ email }: { email: string }) {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!KEY) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", KEY);
    data.append("subject", `Portfolio note from ${data.get("name")}`);
    data.append("from_name", "Portfolio contact form");
    setState("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (json.success) {
        setState("sent");
        form.reset();
      } else setState("error");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="note-form sent" role="status">
        <p className="hand big">got it, thanks!</p>
        <p>Your note is in my inbox. I'll get back to you soon.</p>
        <button type="button" className="ink-btn" onClick={() => setState("idle")}>
          write another
        </button>
      </div>
    );
  }

  return (
    <form className="note-form" onSubmit={onSubmit}>
      <p className="hand form-title">leave a note ✎</p>
      <label>
        <span>name</span>
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        <span>email</span>
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        <span>message</span>
        <textarea name="message" rows={4} required />
      </label>
      {/* Honeypot field for spam bots. Web3Forms drops submissions that fill it. */}
      <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} aria-hidden="true" />
      <div className="form-foot">
        <button type="submit" className="ink-btn" disabled={!KEY || state === "sending"}>
          {state === "sending" ? "sending…" : "send note →"}
        </button>
        {!KEY && (
          <span className="form-msg">
            Form not set up yet. Email me at <a href={`mailto:${email}`}>{email}</a> instead.
          </span>
        )}
        {state === "error" && (
          <span className="form-msg err" role="alert">
            Couldn&apos;t send that. Try again, or email <a href={`mailto:${email}`}>{email}</a>.
          </span>
        )}
      </div>
    </form>
  );
}
