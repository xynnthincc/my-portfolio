"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { AlertCircle, Check, LoaderCircle, Send } from "lucide-react";
import type { ContactDictionary } from "@/content/en/contact";
import {
  CONTACT_LIMITS,
  hasContactErrors,
  normalizeContactInput,
  validateContactInput,
  type ContactApiResponse,
  type ContactField,
  type ContactFieldError,
  type ContactFieldErrors,
} from "@/lib/contact/validation";

type FormCopy = ContactDictionary["form"];
type ServerErrorCode = "INVALID" | "NOT_CONFIGURED" | "RATE_LIMITED" | "SEND_FAILED" | "NETWORK";

function fieldErrorMessage(code: ContactFieldError, copy: FormCopy): string {
  switch (code) {
    case "name_required":
      return copy.errors.nameRequired;
    case "name_length":
      return copy.errors.nameLength;
    case "email_required":
      return copy.errors.emailRequired;
    case "email_invalid":
      return copy.errors.emailInvalid;
    case "email_length":
      return copy.errors.emailLength;
    case "subject_length":
      return copy.errors.subjectLength;
    case "message_required":
      return copy.errors.messageRequired;
    case "message_length":
      return copy.errors.messageLength;
  }
}

function serverErrorMessage(code: ServerErrorCode, copy: FormCopy): string {
  switch (code) {
    case "NOT_CONFIGURED":
      return copy.errorNotConfigured;
    case "RATE_LIMITED":
      return copy.errorRateLimited;
    case "INVALID":
      return copy.errorInvalid;
    case "NETWORK":
      return copy.errorNetwork;
    case "SEND_FAILED":
    default:
      return copy.errorGeneric;
  }
}

export function ContactForm({
  copy,
  email,
}: {
  copy: FormCopy;
  email?: string;
}) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [serverError, setServerError] = useState<ServerErrorCode | null>(null);

  const startedAtRef = useRef(0);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const focusFormOnResetRef = useRef(false);
  const idPrefix = useId();

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "success") {
      successRef.current?.focus();
      return;
    }
    if (status === "idle" && focusFormOnResetRef.current) {
      focusFormOnResetRef.current = false;
      nameInputRef.current?.focus();
    }
  }, [status]);

  function clearFieldError(field: ContactField) {
    if (fieldErrors[field]) {
      setFieldErrors((previous) => {
        const next = { ...previous };
        delete next[field];
        return next;
      });
    }
    if (serverError) setServerError(null);
  }

  function handleChange(field: ContactField) {
    return () => {
      clearFieldError(field);
    };
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const values = normalizeContactInput({
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    });

    const errors = validateContactInput(values);
    setFieldErrors(errors);
    setServerError(null);

    if (hasContactErrors(errors)) {
      const firstInvalidField = (["name", "email", "subject", "message"] as const).find(
        (field) => errors[field],
      );
      if (firstInvalidField) {
        form
          .querySelector<HTMLElement>(`[name="${firstInvalidField}"]`)
          ?.focus();
      }
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          website: String(formData.get("website") ?? ""),
          startedAt: startedAtRef.current || Date.now(),
        }),
      });

      const data = (await response.json().catch(() => null)) as ContactApiResponse | null;

      if (response.ok && data?.ok) {
        form.reset();
        setStatus("success");
        return;
      }

      const code: ServerErrorCode =
        data && !data.ok && typeof data.error === "string"
          ? data.error
          : "SEND_FAILED";
      setServerError(code);
      setStatus("idle");
    } catch {
      setServerError("NETWORK");
      setStatus("idle");
    }
  }

  function handleReset() {
    startedAtRef.current = Date.now();
    setFieldErrors({});
    setServerError(null);
    focusFormOnResetRef.current = true;
    setStatus("idle");
  }

  const fieldId = (field: ContactField) => `${idPrefix}-${field}`;
  const errorId = (field: ContactField) => `${idPrefix}-${field}-error`;
  const describedBy = (field: ContactField) =>
    fieldErrors[field] ? errorId(field) : undefined;

  if (status === "success") {
    return (
      <div
        ref={successRef}
        className="contact-form-success"
        role="status"
        aria-live="polite"
        tabIndex={-1}
      >
        <span className="contact-form-success-icon" aria-hidden="true">
          <Check size={18} />
        </span>
        <h3 className="contact-form-success-title">{copy.successTitle}</h3>
        <p className="contact-form-success-body">{copy.successBody}</p>
        <button type="button" className="btn-secondary" onClick={handleReset}>
          <span>{copy.sendAnother}</span>
        </button>
      </div>
    );
  }

  const isSubmitting = status === "submitting";

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isSubmitting}
    >
      {serverError ? (
        <div className="contact-form-alert" role="alert">
          <AlertCircle size={16} aria-hidden="true" />
          <p>
            <span>{serverErrorMessage(serverError, copy)}</span>
            {email ? (
              <>
                {" "}
                <span>
                  {copy.errorEmailPrefix}{" "}
                  <a href={`mailto:${email}`}>{email}</a>.
                </span>
              </>
            ) : null}
          </p>
        </div>
      ) : null}

      <div className="contact-form-row">
        <div className="contact-field">
          <label className="contact-label" htmlFor={fieldId("name")}>
            {copy.nameLabel}
          </label>
          <input
            ref={nameInputRef}
            id={fieldId("name")}
            name="name"
            type="text"
            className="contact-input"
            autoComplete="name"
            placeholder={copy.namePlaceholder}
            required
            minLength={CONTACT_LIMITS.nameMin}
            maxLength={CONTACT_LIMITS.nameMax}
            aria-invalid={fieldErrors.name ? true : undefined}
            aria-describedby={describedBy("name")}
            onChange={handleChange("name")}
          />
          {fieldErrors.name ? (
            <p className="contact-field-error" id={errorId("name")}>
              {fieldErrorMessage(fieldErrors.name, copy)}
            </p>
          ) : null}
        </div>

        <div className="contact-field">
          <label className="contact-label" htmlFor={fieldId("email")}>
            {copy.emailLabel}
          </label>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            className="contact-input"
            autoComplete="email"
            inputMode="email"
            placeholder={copy.emailPlaceholder}
            required
            maxLength={CONTACT_LIMITS.emailMax}
            aria-invalid={fieldErrors.email ? true : undefined}
            aria-describedby={describedBy("email")}
            onChange={handleChange("email")}
          />
          {fieldErrors.email ? (
            <p className="contact-field-error" id={errorId("email")}>
              {fieldErrorMessage(fieldErrors.email, copy)}
            </p>
          ) : null}
        </div>
      </div>

      <div className="contact-field">
        <label className="contact-label" htmlFor={fieldId("subject")}>
          {copy.subjectLabel}
          <span className="contact-label-optional">{copy.subjectOptional}</span>
        </label>
        <input
          id={fieldId("subject")}
          name="subject"
          type="text"
          className="contact-input"
          autoComplete="off"
          placeholder={copy.subjectPlaceholder}
          maxLength={CONTACT_LIMITS.subjectMax}
          aria-invalid={fieldErrors.subject ? true : undefined}
          aria-describedby={describedBy("subject")}
          onChange={handleChange("subject")}
        />
        {fieldErrors.subject ? (
          <p className="contact-field-error" id={errorId("subject")}>
            {fieldErrorMessage(fieldErrors.subject, copy)}
          </p>
        ) : null}
      </div>

      <div className="contact-field">
        <label className="contact-label" htmlFor={fieldId("message")}>
          {copy.messageLabel}
        </label>
        <textarea
          id={fieldId("message")}
          name="message"
          className="contact-input"
          rows={6}
          placeholder={copy.messagePlaceholder}
          required
          minLength={CONTACT_LIMITS.messageMin}
          maxLength={CONTACT_LIMITS.messageMax}
          aria-invalid={fieldErrors.message ? true : undefined}
          aria-describedby={describedBy("message")}
          onChange={handleChange("message")}
        />
        {fieldErrors.message ? (
          <p className="contact-field-error" id={errorId("message")}>
            {fieldErrorMessage(fieldErrors.message, copy)}
          </p>
        ) : null}
      </div>

      <div className="contact-form-hp" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Website</label>
        <input
          id={`${idPrefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      <div className="contact-form-actions">
        <button type="submit" className="btn-primary contact-submit" disabled={isSubmitting}>
          <span>{isSubmitting ? copy.submitting : copy.submit}</span>
          {isSubmitting ? (
            <LoaderCircle size={16} className="contact-spinner" aria-hidden="true" />
          ) : (
            <Send size={15} aria-hidden="true" />
          )}
        </button>
        <p className="contact-form-privacy">{copy.privacy}</p>
      </div>
    </form>
  );
}
