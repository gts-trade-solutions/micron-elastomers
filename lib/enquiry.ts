import { categoryNames } from "@/content/products";

/**
 * Enquiry shape and validation, shared by the client form and the
 * /api/enquiry route handler.
 *
 * One module, one set of rules: the browser and the server cannot drift
 * apart, and the server never trusts the client's check.
 */

export const ENQUIRY_FIELDS = [
  "name",
  "company",
  "country",
  "email",
  "phone",
  "category",
  "requirement",
] as const;

export type EnquiryField = (typeof ENQUIRY_FIELDS)[number];

export type EnquiryPayload = Record<EnquiryField, string>;

export type EnquiryErrors = Partial<Record<EnquiryField | "drawing", string>>;

export const emptyEnquiry: EnquiryPayload = {
  name: "",
  company: "",
  country: "",
  email: "",
  phone: "",
  category: "",
  requirement: "",
};

/** Upload limits, enforced on both sides. */
export const DRAWING_MAX_BYTES = 10 * 1024 * 1024;

export const DRAWING_EXTENSIONS = [
  ".pdf",
  ".dwg",
  ".dxf",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
] as const;

/**
 * `accept` for the file input. DWG and DXF have no reliable MIME type across
 * browsers, so extensions are listed alongside the media types.
 */
export const DRAWING_ACCEPT = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
  ...DRAWING_EXTENSIONS,
].join(",");

/**
 * Deliberately permissive. The purpose is to catch a typo before the enquiry
 * is lost, not to adjudicate RFC 5322 — an over-strict pattern rejects valid
 * addresses and costs a real lead.
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Digits, spaces, dashes, brackets and a leading +. Min 7 digits. */
const PHONE_ALLOWED = /^[+\d\s().-]+$/;

const MAX = {
  name: 120,
  company: 160,
  country: 80,
  email: 200,
  phone: 40,
  category: 120,
  requirement: 4000,
} satisfies Record<EnquiryField, number>;

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/** Normalise unknown input (form data or JSON) into the payload shape. */
export function normaliseEnquiry(input: Record<string, unknown>): EnquiryPayload {
  return ENQUIRY_FIELDS.reduce((accumulator, field) => {
    accumulator[field] = text(input[field]).slice(0, MAX[field]);
    return accumulator;
  }, {} as EnquiryPayload);
}

/**
 * Validate a normalised payload. Returns a field-keyed error map; empty means
 * valid.
 *
 * Required: name, email, requirement. A buyer sending a drawing should not be
 * blocked for leaving out a company name or a phone number.
 */
export function validateEnquiry(payload: EnquiryPayload): EnquiryErrors {
  const errors: EnquiryErrors = {};

  if (!payload.name) {
    errors.name = "Please tell us your name.";
  } else if (payload.name.length < 2) {
    errors.name = "That name looks too short.";
  }

  if (!payload.email) {
    errors.email = "We need an email address to reply to.";
  } else if (!EMAIL.test(payload.email)) {
    errors.email = "That does not look like an email address.";
  }

  if (payload.phone) {
    const digits = payload.phone.replace(/\D/g, "");
    if (!PHONE_ALLOWED.test(payload.phone) || digits.length < 7) {
      errors.phone = "Please enter a reachable phone number, with country code.";
    }
  }

  if (payload.category && !categoryNames.includes(payload.category)) {
    errors.category = "Please choose a category from the list.";
  }

  if (!payload.requirement) {
    errors.requirement = "Tell us what you need — section, compound, quantity.";
  } else if (payload.requirement.length < 10) {
    errors.requirement = "A little more detail would help us quote accurately.";
  }

  return errors;
}

/** Validate an optional drawing upload. Returns an error string, or null. */
export function validateDrawing(file: File | null | undefined): string | null {
  if (!file || file.size === 0) return null;

  if (file.size > DRAWING_MAX_BYTES) {
    const mb = Math.round(DRAWING_MAX_BYTES / (1024 * 1024));
    return `That file is larger than ${mb} MB. Send a link instead, or compress it.`;
  }

  const name = file.name.toLowerCase();
  const allowed = DRAWING_EXTENSIONS.some((extension) =>
    name.endsWith(extension),
  );
  if (!allowed) {
    return `Accepted formats: ${DRAWING_EXTENSIONS.join(", ")}.`;
  }

  return null;
}

export function hasErrors(errors: EnquiryErrors): boolean {
  return Object.keys(errors).length > 0;
}

/** Human labels, used by the form and by the logged payload. */
export const fieldLabels: Record<EnquiryField, string> = {
  name: "Name",
  company: "Company",
  country: "Country",
  email: "Email",
  phone: "Phone",
  category: "Product category",
  requirement: "Requirement",
};
