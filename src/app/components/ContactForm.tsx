"use client";
import emailjs from "@emailjs/browser";
import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "";
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";

const FALLBACK_EMAIL = "kapildaryani5802@gmail.com";

const SEND_LIMIT = 2;
const SEND_COUNT_KEY = "contact-form-sends";

const readSendCount = () => {
  try {
    return Number(window.localStorage.getItem(SEND_COUNT_KEY)) || 0;
  } catch {
    return 0;
  }
};

const writeSendCount = (count: number) => {
  try {
    window.localStorage.setItem(SEND_COUNT_KEY, String(count));
  } catch {
    // Storage unavailable (private mode etc.); the limit just won't persist.
  }
};

const topics = ["New project", "Job opportunity", "Freelance", "Just saying hi"];

type Status = "idle" | "sending" | "sent" | "error";

type Fields = {
  name: string;
  email: string;
  message: string;
  // Honeypot: hidden from people, bots tend to fill it in.
  website: string;
};

const emptyFields: Fields = { name: "", email: "", message: "", website: "" };

const validate = (fields: Fields) => {
  const errors: Partial<Record<keyof Fields, string>> = {};
  if (!fields.name.trim()) errors.name = "Please tell me your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (fields.message.trim().length < 10) {
    errors.message = "A few more words, please (at least 10 characters).";
  }
  return errors;
};

export default function ContactForm() {
  const [fields, setFields] = useState<Fields>(emptyFields);
  const [topic, setTopic] = useState(topics[0]);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorText, setErrorText] = useState("");
  const [sendCount, setSendCount] = useState(0);

  // Read after mount so server and client render the same markup.
  useEffect(() => {
    setSendCount(readSendCount());
  }, []);

  const limitReached = sendCount >= SEND_LIMIT;

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof Fields]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending" || limitReached) return;

    const nextErrors = validate(fields);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    // Quietly drop bot submissions.
    if (fields.website) {
      setStatus("sent");
      return;
    }

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setErrorText("The contact form isn't set up yet.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: fields.name.trim(),
          email: fields.email.trim(),
          reply_to: fields.email.trim(),
          topic,
          message: fields.message.trim(),
        },
        {
          publicKey: PUBLIC_KEY,
          blockHeadless: true,
          limitRate: { id: "contact-form", throttle: 10000 },
        }
      );
      const nextCount = readSendCount() + 1;
      writeSendCount(nextCount);
      setSendCount(nextCount);
      setStatus("sent");
      setFields(emptyFields);
    } catch (error) {
      const text =
        error && typeof error === "object" && "text" in error ? String(error.text) : "";
      setErrorText(
        text.toLowerCase().includes("too many")
          ? "You just sent a message. Please wait a few seconds before sending another."
          : "Something went wrong while sending."
      );
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="contact-card contact-success" role="status">
        <div className="contact-success__rocket" aria-hidden="true">
          <svg viewBox="0 0 24 48" width="40" height="80">
            <path className="rocket__flame" d="M9.5 33 Q12 47 14.5 33 Z" fill="#ffa94d" />
            <path d="M7 22 L2 34 L7 31 Z" fill="#34d0e8" />
            <path d="M17 22 L22 34 L17 31 Z" fill="#34d0e8" />
            <rect x="9" y="29.5" width="6" height="3.5" rx="1" fill="#6b7c93" />
            <path d="M12 2 C17 8 18 16 17 30 L7 30 C6 16 7 8 12 2 Z" fill="#e8f4ff" />
            <path d="M12 2 C14.5 5 15.8 8 16.4 11 L7.6 11 C8.2 8 9.5 5 12 2 Z" fill="#34d0e8" />
            <circle cx="12" cy="17" r="3" fill="#0e192d" stroke="#34d0e8" strokeWidth="1.2" />
          </svg>
        </div>
        <h2>Message launched!</h2>
        <p>Thanks for reaching out. I&apos;ll get back to you as soon as I can.</p>
      </div>
    );
  }

  if (limitReached) {
    return (
      <div className="contact-card contact-success" role="status">
        <h2>Message limit reached</h2>
        <p>
          You&apos;ve already sent {SEND_LIMIT} messages. I&apos;ll reply soon. For anything else, email me
          directly at <a href={`mailto:${FALLBACK_EMAIL}`}>{FALLBACK_EMAIL}</a>.
        </p>
      </div>
    );
  }

  return (
    <form className="contact-card contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__head">
        <h2>Send a message</h2>
        <p>Fill this in and it lands straight in my inbox.</p>
      </div>

      <fieldset className="contact-topics">
        <legend className="case-label">What&apos;s it about?</legend>
        <div>
          {topics.map((item) => (
            <button
              key={item}
              type="button"
              className={topic === item ? "active" : ""}
              aria-pressed={topic === item}
              onClick={() => setTopic(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="contact-form__row">
        <label className="contact-field">
          <span>Your name</span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Jane Doe"
            value={fields.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <em>{errors.name}</em>}
        </label>
        <label className="contact-field">
          <span>Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="jane@example.com"
            value={fields.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <em>{errors.email}</em>}
        </label>
      </div>

      <label className="contact-field">
        <span>Message</span>
        <textarea
          name="message"
          rows={6}
          placeholder="Tell me about your idea, role or question..."
          value={fields.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && <em>{errors.message}</em>}
      </label>

      <label className="contact-honeypot" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" value={fields.website} onChange={handleChange} />
      </label>

      {status === "error" && (
        <p className="contact-error" role="alert">
          {errorText} You can email me directly at{" "}
          <a href={`mailto:${FALLBACK_EMAIL}`}>{FALLBACK_EMAIL}</a>.
        </p>
      )}

      <button type="submit" className="main-btn contact-submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send message"}
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" />
        </svg>
      </button>
    </form>
  );
}
