export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 80,
  emailMax: 254,
  subjectMax: 120,
  messageMin: 10,
  messageMax: 4000,
} as const;

export type ContactField = "name" | "email" | "subject" | "message";

export type ContactFieldError =
  | "name_required"
  | "name_length"
  | "email_required"
  | "email_invalid"
  | "email_length"
  | "subject_length"
  | "message_required"
  | "message_length";

export type ContactFieldErrors = Partial<Record<ContactField, ContactFieldError>>;

export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactApiErrorCode =
  | "INVALID"
  | "NOT_CONFIGURED"
  | "RATE_LIMITED"
  | "SEND_FAILED";

export type ContactApiResponse =
  | { ok: true }
  | { ok: false; error: ContactApiErrorCode };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function normalizeContactInput(raw: {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}): ContactInput {
  return {
    name: readString(raw.name),
    email: readString(raw.email),
    subject: readString(raw.subject),
    message: readString(raw.message),
  };
}

export function validateContactInput(values: ContactInput): ContactFieldErrors {
  const errors: ContactFieldErrors = {};

  if (!values.name) {
    errors.name = "name_required";
  } else if (
    values.name.length < CONTACT_LIMITS.nameMin ||
    values.name.length > CONTACT_LIMITS.nameMax
  ) {
    errors.name = "name_length";
  }

  if (!values.email) {
    errors.email = "email_required";
  } else if (values.email.length > CONTACT_LIMITS.emailMax) {
    errors.email = "email_length";
  } else if (!EMAIL_PATTERN.test(values.email)) {
    errors.email = "email_invalid";
  }

  if (values.subject.length > CONTACT_LIMITS.subjectMax) {
    errors.subject = "subject_length";
  }

  if (!values.message) {
    errors.message = "message_required";
  } else if (
    values.message.length < CONTACT_LIMITS.messageMin ||
    values.message.length > CONTACT_LIMITS.messageMax
  ) {
    errors.message = "message_length";
  }

  return errors;
}

export function hasContactErrors(errors: ContactFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}
