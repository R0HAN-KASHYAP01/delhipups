"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { CheckCircle2, Loader2, TriangleAlert } from "lucide-react";
import { submitContact } from "../../app/contact/actions";
import { CONTACT_LIMITS, validateContact } from "../../lib/contactValidation";
import Button from "../ui/Button";

const FIELD_ORDER = ["name", "email", "subject", "message"];

function inputClasses(hasError) {
  return `w-full rounded-2xl border bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-500 ${
    hasError ? "border-red-400" : "border-ink/10"
  }`;
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [sent, setSent] = useState(false);
  const [messageLength, setMessageLength] = useState(0);
  const [pending, startTransition] = useTransition();
  const successRef = useRef(null);

  // Move keyboard/screen-reader focus to the confirmation message
  useEffect(() => {
    if (sent) successRef.current?.focus();
  }, [sent]);

  function focusFirstError(found) {
    const firstKey = FIELD_ORDER.find((key) => found[key]);
    if (firstKey) document.getElementById(`contact-${firstKey}`)?.focus();
  }

  // Clears a field's error as soon as the person edits it
  function handleChange(event) {
    const { name, value } = event.target;
    if (name === "message") setMessageLength(value.length);
    if (errors[name]) setErrors((previous) => ({ ...previous, [name]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setFormError("");

    const formData = new FormData(event.currentTarget);
    const { errors: found } = validateContact(Object.fromEntries(formData));

    setErrors(found);
    if (Object.keys(found).length > 0) {
      focusFirstError(found);
      return;
    }

    startTransition(async () => {
      try {
        const result = await submitContact(formData);

        if (result.ok) {
          setSent(true);
          return;
        }

        const serverErrors = result.errors ?? {};
        setErrors(serverErrors);
        setFormError(result.message ?? "");
        focusFirstError(serverErrors);
      } catch {
        setFormError(
          "We couldn’t send your message. Please check your connection and try again."
        );
      }
    });
  }

  if (sent) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-3xl bg-sage-100 p-8 text-center outline-none sm:p-12"
      >
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-sage-700">
          <CheckCircle2 size={28} aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-semibold">Message sent</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm text-ink/80">
          Thank you for getting in touch. We read every message and will do our
          best to reply soon.
        </p>
        <div className="mt-6">
          <Button
            variant="secondary"
            onClick={() => {
              setSent(false);
              setErrors({});
              setMessageLength(0);
            }}
          >
            Send another message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onChange={handleChange}
      noValidate
      className="space-y-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5 sm:p-8"
    >
      {formError && (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-2xl bg-red-50 p-4 text-sm text-red-700"
        >
          <TriangleAlert size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
          {formError}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-name" label="Your name" error={errors.name}>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={CONTACT_LIMITS.name}
            required
            aria-required="true"
            aria-invalid={errors.name ? "true" : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={inputClasses(errors.name)}
          />
        </Field>

        <Field id="contact-email" label="Email address" error={errors.email}>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={CONTACT_LIMITS.email}
            required
            aria-required="true"
            aria-invalid={errors.email ? "true" : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={inputClasses(errors.email)}
          />
        </Field>
      </div>

      <Field id="contact-subject" label="Subject" error={errors.subject}>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          maxLength={CONTACT_LIMITS.subject}
          required
          aria-required="true"
          aria-invalid={errors.subject ? "true" : undefined}
          aria-describedby={errors.subject ? "contact-subject-error" : undefined}
          className={inputClasses(errors.subject)}
        />
      </Field>

      <Field id="contact-message" label="Message" error={errors.message}>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          maxLength={CONTACT_LIMITS.messageMax}
          required
          aria-required="true"
          aria-invalid={errors.message ? "true" : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`${inputClasses(errors.message)} resize-y`}
        />
        <p className="mt-1.5 text-right text-xs text-muted">
          {messageLength} / {CONTACT_LIMITS.messageMax}
        </p>
      </Field>

      {/* Spam trap: hidden from people, visible to bots */}
      <div
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto">
        {pending ? (
          <>
            <Loader2 size={18} aria-hidden="true" className="animate-spin" />
            Sending…
          </>
        ) : (
          "Send message"
        )}
      </Button>
    </form>
  );
}