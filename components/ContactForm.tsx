"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

/** Sends to the same free Formspree endpoint the PHP site used, without leaving the page. */
export default function ContactForm({ dark = false }: { dark?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(site.formspree, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className={`cform ${dark ? "cform--dark" : ""}`} onSubmit={onSubmit}>
      <label className="field">
        <input type="text" name="name" required placeholder=" " autoComplete="name" />
        <span>Name</span>
      </label>
      <label className="field">
        <input type="email" name="email" required placeholder=" " autoComplete="email" />
        <span>Email</span>
      </label>
      <label className="field">
        <textarea name="message" required placeholder=" " rows={3} />
        <span>Message</span>
      </label>
      <div className="cform__row">
        <button type="submit" className="btn btn--send" disabled={status === "sending"}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path
              d="M1.946 9.315c-.522-.174-.527-.455.01-.634l19.087-6.362c.529-.176.832.12.684.638l-5.454 19.086c-.15.529-.455.547-.679.045L12 14l6-8-8 6-8.054-2.685z"
              fill="currentColor"
            />
          </svg>
          <span>{status === "sending" ? "Sending" : "Send"}</span>
        </button>
        <p className="cform__status" role="status">
          {status === "sent" && "Thank you! We'll get back to you soon."}
          {status === "error" && `Something went wrong. Please email us at ${site.email}.`}
        </p>
      </div>
    </form>
  );
}
