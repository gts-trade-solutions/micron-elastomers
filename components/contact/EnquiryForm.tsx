"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { Button } from "@/components/ui/Button";
import { ease } from "@/lib/motion";
import {
  DRAWING_ACCEPT,
  DRAWING_EXTENSIONS,
  DRAWING_MAX_BYTES,
  ENQUIRY_FIELDS,
  emptyEnquiry,
  fieldLabels,
  hasErrors,
  normaliseEnquiry,
  validateDrawing,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryField,
  type EnquiryPayload,
} from "@/lib/enquiry";
import { categoryNames } from "@/content/products";

type Status = "idle" | "submitting" | "success" | "error";

const REQUIRED: EnquiryField[] = ["name", "email", "requirement"];

/**
 * Enquiry form.
 *
 * Validation runs through lib/enquiry, the same module the API route uses, so
 * the browser and the server cannot disagree about what a valid enquiry is —
 * and the server still re-checks everything rather than trusting this.
 *
 * Accessibility
 * - Every field has a real <label>; errors are tied to their input with
 *   aria-describedby and announced via role="alert".
 * - A failed submit moves focus to the first field with an error, so a
 *   keyboard or screen-reader user is not left guessing what went wrong.
 * - The native file input is styled rather than replaced, keeping its
 *   keyboard and assistive-tech behaviour intact.
 * - The success panel is a live region, so it is announced when it replaces
 *   the form.
 */
export default function EnquiryForm() {
  const [values, setValues] = useState<EnquiryPayload>(emptyEnquiry);

  // A product tile links here with the family — and sometimes the exact
  // line — in the query string. That is read after mount from
  // location.search rather than with useSearchParams: useSearchParams makes
  // this subtree bail out of prerendering, which would leave the form out of
  // the static HTML and swap a placeholder for it on hydration. Reading it in
  // an effect keeps the whole form in the prerendered page, so there is no
  // layout shift and nothing for a crawler to miss.
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const presetCategory = query.get("category") ?? "";
    const presetProduct = query.get("product") ?? "";
    if (!presetCategory && !presetProduct) return;

    setValues((current) => ({
      ...current,
      category: categoryNames.includes(presetCategory)
        ? presetCategory
        : current.category,
      requirement:
        presetProduct && !current.requirement
          ? `Enquiry about ${presetProduct}.

Section: 
Compound / hardness: 
Quantity: 
Target date: `
          : current.requirement,
    }));
  }, []);

  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [drawingName, setDrawingName] = useState("");

  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function update(field: EnquiryField) {
    return (
      event: ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
      // Clear the error as soon as the field is touched again, rather than
      // leaving a stale complaint under a field being corrected.
      setErrors((current) => {
        if (!current[field]) return current;
        const next = { ...current };
        delete next[field];
        return next;
      });
    };
  }

  function focusFirstError(found: EnquiryErrors) {
    const order: (EnquiryField | "drawing")[] = [...ENQUIRY_FIELDS, "drawing"];
    const first = order.find((field) => found[field]);
    if (!first) return;
    const element = formRef.current?.elements.namedItem(first);
    if (element instanceof HTMLElement) element.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const payload = normaliseEnquiry(values);
    const found = validateEnquiry(payload);

    const file = fileRef.current?.files?.[0] ?? null;
    const drawingError = validateDrawing(file);
    if (drawingError) found.drawing = drawingError;

    if (hasErrors(found)) {
      setErrors(found);
      setStatus("idle");
      focusFirstError(found);
      return;
    }

    setErrors({});
    setStatus("submitting");
    setServerMessage("");

    try {
      // Multipart, so the optional drawing rides along with the fields.
      const body = new FormData();
      for (const field of ENQUIRY_FIELDS) body.append(field, payload[field]);
      if (file && file.size > 0) body.append("drawing", file);

      const response = await fetch("/api/enquiry", {
        method: "POST",
        body,
      });

      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; errors?: EnquiryErrors; message?: string }
        | null;

      if (!response.ok || !result?.ok) {
        if (result?.errors && hasErrors(result.errors)) {
          setErrors(result.errors);
          setStatus("idle");
          focusFirstError(result.errors);
          return;
        }
        throw new Error(result?.message ?? "Request failed");
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setServerMessage(
        "We could not send that just now. Please try again, or email us directly.",
      );
    }
  }

  function reset() {
    setValues({ ...emptyEnquiry });
    setDrawingName("");
    setErrors({});
    setServerMessage("");
    setStatus("idle");
    if (fileRef.current) fileRef.current.value = "";
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: ease.outExpo }}
            role="status"
            aria-live="polite"
            className="border border-accent/40 bg-surface p-10 lg:p-14"
          >
            {/* Tick draws itself in, using the same technique as the
                profile artwork. */}
            <motion.svg
              viewBox="0 0 48 48"
              aria-hidden="true"
              className="mb-8 size-12 text-accent"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <motion.path
                d="M4 24 L18 38 L44 10"
                pathLength={1}
                initial={{ strokeDasharray: 1, strokeDashoffset: 1 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.7, ease: ease.outExpo, delay: 0.15 }}
              />
            </motion.svg>

            <h3 className="text-display-3 text-ink">Enquiry received.</h3>
            <p className="mt-5 max-w-prose text-lead text-muted">
              Thank you. We have your requirement and will come back with a
              compound, a die plan and a price.
            </p>

            <div className="mt-10">
              <Button type="button" variant="secondary" onClick={reset}>
                Send another enquiry
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <fieldset
              disabled={status === "submitting"}
              className="space-y-8 disabled:opacity-70"
            >
              <legend className="sr-only">Enquiry details</legend>

              <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
                <Field
                  name="name"
                  value={values.name}
                  onChange={update("name")}
                  error={errors.name}
                  autoComplete="name"
                />
                <Field
                  name="company"
                  value={values.company}
                  onChange={update("company")}
                  error={errors.company}
                  autoComplete="organization"
                />
                <Field
                  name="country"
                  value={values.country}
                  onChange={update("country")}
                  error={errors.country}
                  autoComplete="country-name"
                />
                <Field
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={update("email")}
                  error={errors.email}
                  autoComplete="email"
                  inputMode="email"
                />
                <Field
                  name="phone"
                  type="tel"
                  value={values.phone}
                  onChange={update("phone")}
                  error={errors.phone}
                  autoComplete="tel"
                  inputMode="tel"
                  hint="With country code"
                />

                {/* Category */}
                <div>
                  <Label name="category" />
                  <select
                    id="category"
                    name="category"
                    value={values.category}
                    onChange={update("category")}
                    aria-invalid={errors.category ? true : undefined}
                    aria-describedby={
                      errors.category ? "category-error" : undefined
                    }
                    className={`w-full border bg-base px-4 py-3.5 text-ink transition-colors duration-fast focus:border-accent focus:outline-none ${
                      errors.category ? "border-accent" : "border-dim"
                    }`}
                  >
                    <option value="">Select a category</option>
                    {categoryNames.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                  <FieldError id="category-error" message={errors.category} />
                </div>
              </div>

              {/* Requirement */}
              <div>
                <Label
                  name="requirement"
                  hint="Section, compound, hardness, quantity, target date"
                />
                <textarea
                  id="requirement"
                  name="requirement"
                  rows={7}
                  value={values.requirement}
                  onChange={update("requirement")}
                  aria-invalid={errors.requirement ? true : undefined}
                  aria-describedby={
                    errors.requirement
                      ? "requirement-error"
                      : "requirement-hint"
                  }
                  className={`w-full resize-y border bg-base px-4 py-3.5 text-ink transition-colors duration-fast focus:border-accent focus:outline-none ${
                    errors.requirement ? "border-accent" : "border-dim"
                  }`}
                />
                <FieldError
                  id="requirement-error"
                  message={errors.requirement}
                />
              </div>

              {/* Drawing */}
              <div>
                <Label
                  name="drawing"
                  label="Drawing"
                  optional
                  hint={`${DRAWING_EXTENSIONS.join(", ")} · up to ${Math.round(
                    DRAWING_MAX_BYTES / (1024 * 1024),
                  )} MB`}
                />
                <input
                  ref={fileRef}
                  id="drawing"
                  name="drawing"
                  type="file"
                  accept={DRAWING_ACCEPT}
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    setDrawingName(file?.name ?? "");
                    const message = validateDrawing(file ?? null);
                    setErrors((current) => {
                      const next = { ...current };
                      if (message) next.drawing = message;
                      else delete next.drawing;
                      return next;
                    });
                  }}
                  aria-invalid={errors.drawing ? true : undefined}
                  aria-describedby={
                    errors.drawing ? "drawing-error" : "drawing-hint"
                  }
                  className={`w-full cursor-pointer border bg-base px-4 py-3 text-sm text-muted transition-colors duration-fast file:mr-4 file:cursor-pointer file:border-0 file:bg-raised file:px-4 file:py-2 file:text-xs file:font-semibold file:tracking-wider file:text-ink file:uppercase hover:file:bg-accent hover:file:text-accent-ink focus:border-accent focus:outline-none ${
                    errors.drawing ? "border-accent" : "border-dim"
                  }`}
                />
                <FieldError id="drawing-error" message={errors.drawing} />
                {drawingName && !errors.drawing ? (
                  <p className="label mt-3 text-faint">
                    Attached: <span className="text-ink">{drawingName}</span>
                  </p>
                ) : null}
              </div>
            </fieldset>

            {/* Submit */}
            <div className="flex flex-wrap items-center gap-6 border-t border-line pt-8">
              <Button type="submit" disabled={status === "submitting"}>
                {status === "submitting" ? "Sending…" : "Send enquiry"}
              </Button>
              <p className="label text-faint">
                {REQUIRED.map((field) => fieldLabels[field]).join(" · ")}{" "}
                required
              </p>
            </div>

            {status === "error" ? (
              <p
                role="alert"
                className="border border-accent/50 bg-accent/5 px-4 py-3 text-sm text-ink"
              >
                {serverMessage}
              </p>
            ) : null}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Field parts ──────────────────────────────────────────────────────── */

function Label({
  name,
  label,
  optional = false,
  hint,
}: {
  name: string;
  label?: string;
  optional?: boolean;
  hint?: string;
}) {
  return (
    <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <label htmlFor={name} className="label text-muted">
        {label ?? fieldLabels[name as EnquiryField]}
        {optional ? (
          <span className="ml-2 text-faint normal-case">(optional)</span>
        ) : null}
      </label>
      {hint ? (
        <span id={`${name}-hint`} className="label text-faint">
          {hint}
        </span>
      ) : null}
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-sm text-accent">
      {message}
    </p>
  );
}

function Field({
  name,
  value,
  onChange,
  error,
  type = "text",
  hint,
  ...rest
}: {
  name: EnquiryField;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  type?: string;
  hint?: string;
} & Omit<React.ComponentProps<"input">, "name" | "value" | "onChange" | "type">) {
  const errorId = `${name}-error`;

  return (
    <div>
      <Label name={name} hint={hint} />
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? `${name}-hint` : undefined}
        className={`w-full border bg-base px-4 py-3.5 text-ink transition-colors duration-fast placeholder:text-faint focus:border-accent focus:outline-none ${
          error ? "border-accent" : "border-dim"
        }`}
        {...rest}
      />
      <FieldError id={errorId} message={error} />
    </div>
  );
}
