"use client";

import { AlertCircle, CheckCircle2, Mail, Send } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { SITE_META, pickText } from "@/data/content";
import { UI_STRINGS } from "@/data/i18n";
import type { Locale } from "@/data/types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type SubmitStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success" }
  | { state: "unconfigured"; mailtoHref: string }
  | { state: "error"; message: string };

export function ContactForm({
  locale,
  selectedTopic,
  onTopicChange,
  focusNonce = 0,
}: {
  locale: Locale;
  selectedTopic?: string;
  onTopicChange?: (topic: string) => void;
  focusNonce?: number;
}) {
  const formCopy = UI_STRINGS.contactForm;
  const headingId = useId();
  const nameId = useId();
  const emailId = useId();
  const emailErrorId = useId();
  const topicId = useId();
  const messageId = useId();
  const messageErrorId = useId();

  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [internalTopic, setInternalTopic] = useState(selectedTopic ?? "general");
  const topic = selectedTopic ?? internalTopic;
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  useEffect(() => {
    if (focusNonce > 0) {
      messageRef.current?.focus();
    }
  }, [focusNonce]);

  const [emailError, setEmailError] = useState<string | null>(null);
  const [messageError, setMessageError] = useState<string | null>(null);
  const [status, setStatus] = useState<SubmitStatus>({ state: "idle" });

  function validateEmail(val: string): string | null {
    if (!EMAIL_RE.test(val.trim())) {
      return pickText(formCopy.validationEmail, locale);
    }
    return null;
  }

  function validateMessage(val: string): string | null {
    if (val.trim().length < 10) {
      return pickText(formCopy.validationMessage, locale);
    }
    return null;
  }

  function buildMailtoHref() {
    const topicObj = formCopy.topics.find((t) => t.value === topic);
    const topicLabel = topicObj ? pickText(topicObj.label, locale) : topic;
    const subject = `[Amal Foundation · ${topicLabel}] ${name.trim() || email.trim()}`;
    const body = `${name.trim() ? `Name: ${name.trim()}\n` : ""}Email: ${email.trim()}\nTopic: ${topicLabel}\n\n${message.trim()}`;
    return `mailto:${SITE_META.emails.primary}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const eErr = validateEmail(email);
    const mErr = validateMessage(message);
    setEmailError(eErr);
    setMessageError(mErr);

    if (eErr) {
      emailRef.current?.focus();
      return;
    }
    if (mErr) {
      messageRef.current?.focus();
      return;
    }

    setStatus({ state: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          topic,
          message,
          locale,
          website_url_honeypot: honeypot,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        delivered?: boolean;
        code?: string;
        error?: string;
      };

      if (response.ok && data.ok === true && data.delivered === true) {
        setStatus({ state: "success" });
        setName("");
        setEmail("");
        setMessage("");
        return;
      }

      if (data.code === "DELIVERY_NOT_CONFIGURED") {
        setStatus({ state: "unconfigured", mailtoHref: buildMailtoHref() });
        return;
      }

      setStatus({
        state: "error",
        message: data.error || pickText(formCopy.networkErrorText, locale),
      });
    } catch {
      setStatus({
        state: "error",
        message: pickText(formCopy.networkErrorText, locale),
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={headingId}
      className="rounded-2xl border border-sand-border bg-white p-6 shadow-xs sm:p-8"
    >
      <h2 id={headingId} className="text-2xl font-bold tracking-tight text-forest">
        {pickText(formCopy.heading, locale)}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {pickText(formCopy.intro, locale)}
      </p>

      {/* Honeypot hidden from screen readers and keyboard order */}
      <input
        type="text"
        name="website_url_honeypot"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
        className="visually-hidden"
      />

      <div className="mt-6 space-y-5">
        <div>
          <label
            htmlFor={nameId}
            className="block text-sm font-semibold text-charcoal"
          >
            {pickText(formCopy.nameLabel, locale)}
          </label>
          <input
            id={nameId}
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={pickText(formCopy.namePlaceholder, locale)}
            className="field-control mt-1.5 min-h-[48px] w-full rounded-md border border-sand-border bg-ivory px-3.5 py-2.5 text-base text-charcoal placeholder:text-muted/70 focus:border-forest focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor={emailId}
            className="block text-sm font-semibold text-charcoal"
          >
            {pickText(formCopy.emailLabel, locale)}{" "}
            <span aria-hidden="true" className="text-forest">
              *
            </span>
          </label>
          <input
            ref={emailRef}
            id={emailId}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            required
            value={email}
            onChange={(e) => {
              const v = e.target.value;
              setEmail(v);
              if (emailError && !validateEmail(v)) setEmailError(null);
            }}
            onBlur={() => {
              if (email.trim().length > 0) setEmailError(validateEmail(email));
            }}
            aria-invalid={emailError ? "true" : undefined}
            aria-describedby={emailError ? emailErrorId : undefined}
            placeholder={pickText(formCopy.emailPlaceholder, locale)}
            className="field-control mt-1.5 min-h-[48px] w-full rounded-md border border-sand-border bg-ivory px-3.5 py-2.5 text-base text-charcoal placeholder:text-muted/70 focus:border-forest focus:bg-white"
          />
          {emailError && (
            <p
              id={emailErrorId}
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#8C1D18]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{emailError}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={topicId}
            className="block text-sm font-semibold text-charcoal"
          >
            {pickText(formCopy.topicLabel, locale)}
          </label>
          <select
            id={topicId}
            name="topic"
            value={topic}
            onChange={(e) => {
              setInternalTopic(e.target.value);
              onTopicChange?.(e.target.value);
            }}
            className="field-control mt-1.5 min-h-[48px] w-full rounded-md border border-sand-border bg-ivory px-3.5 py-2.5 text-base text-charcoal focus:border-forest focus:bg-white"
          >
            {formCopy.topics.map((t) => (
              <option key={t.value} value={t.value}>
                {pickText(t.label, locale)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={messageId}
            className="block text-sm font-semibold text-charcoal"
          >
            {pickText(formCopy.messageLabel, locale)}{" "}
            <span aria-hidden="true" className="text-forest">
              *
            </span>
          </label>
          <textarea
            ref={messageRef}
            id={messageId}
            name="message"
            rows={5}
            required
            value={message}
            onChange={(e) => {
              const v = e.target.value;
              setMessage(v);
              if (messageError && !validateMessage(v)) setMessageError(null);
            }}
            onBlur={() => {
              if (message.trim().length > 0)
                setMessageError(validateMessage(message));
            }}
            aria-invalid={messageError ? "true" : undefined}
            aria-describedby={messageError ? messageErrorId : undefined}
            placeholder={pickText(formCopy.messagePlaceholder, locale)}
            className="field-control mt-1.5 w-full rounded-md border border-sand-border bg-ivory px-3.5 py-2.5 text-base text-charcoal placeholder:text-muted/70 focus:border-forest focus:bg-white"
          />
          {messageError && (
            <p
              id={messageErrorId}
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#8C1D18]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{messageError}</span>
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={status.state === "submitting"}
          className="btn-sheen inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-forest px-7 py-3 text-base font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-deep active:scale-[0.98] disabled:opacity-60 sm:w-auto"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>
            {status.state === "submitting"
              ? pickText(formCopy.sending, locale)
              : pickText(formCopy.submit, locale)}
          </span>
        </button>

        {/* Live Submission Status Region */}
        <div role="status" aria-live="polite" className="pt-1">
          {status.state === "success" && (
            <div className="rounded-lg border border-forest/30 bg-sage-wash p-4 text-sm text-forest">
              <p className="flex items-center gap-2 font-bold">
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{pickText(formCopy.successTitle, locale)}</span>
              </p>
              <p className="mt-1 leading-relaxed text-charcoal">
                {pickText(formCopy.successText, locale)}
              </p>
            </div>
          )}

          {status.state === "unconfigured" && (
            <div className="rounded-lg border border-sage/35 bg-cream p-4 text-sm text-charcoal">
              <p className="flex items-start gap-2 font-bold text-forest">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{pickText(formCopy.notConfiguredTitle, locale)}</span>
              </p>
              <p className="mt-1.5 leading-relaxed text-charcoal/85">
                {pickText(formCopy.notConfiguredText, locale)}
              </p>
              <a
                href={status.mailtoHref}
                className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-forest px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-forest-deep"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{pickText(formCopy.openEmailClient, locale)}</span>
              </a>
            </div>
          )}

          {status.state === "error" && (
            <div className="rounded-lg border border-[#8C1D18]/30 bg-[#FDF3F2] p-4 text-sm text-[#8C1D18]">
              <p className="flex items-center gap-2 font-semibold">
                <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{status.message}</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
