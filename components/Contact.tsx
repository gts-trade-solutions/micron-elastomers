"use client";

import { AnimatePresence, motion, type Variants } from "motion/react";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { Button, ButtonLink } from "@/components/Button";
import Reveal from "@/components/Reveal";
import { company, contact } from "@/lib/content";
import { onQuoteRequest, quoteMessage } from "@/lib/quote";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ── Form model ──────────────────────────────────────────────────────────── */

type FormValues = {
  title: string;
  name: string;
  mobile: string;
  email: string;
  description: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  title: contact.titles[0],
  name: "",
  mobile: "",
  email: "",
  description: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }
  if (values.mobile.replace(/\D/g, "").length < 10) {
    errors.mobile = "Please enter a valid mobile number.";
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.description.trim().length < 10) {
    errors.description = "Please describe your requirement.";
  }

  return errors;
}

/* ── Field shell ─────────────────────────────────────────────────────────── */

const CONTROL_CLASS =
  "w-full rounded-[10px] border border-line bg-surface px-4 py-3 text-base text-ink transition-colors placeholder:text-muted/50 hover:border-muted/40 focus:border-accent focus-visible:outline-offset-1";

function Field({
  name,
  label,
  error,
  children,
  className = "",
}: {
  name: string;
  label: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="block pb-2 text-sm font-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${name}-error`} role="alert" className="pt-2 text-sm text-accent">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/* ── Detail row ──────────────────────────────────────────────────────────── */

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-b border-line py-5 last:border-b-0">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="pt-1.5">{children}</dd>
    </div>
  );
}

/* ── Section ─────────────────────────────────────────────────────────────── */

const panel: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
  exit: { opacity: 0, y: -14, transition: { duration: 0.35, ease: EASE } },
};

export default function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);

  // A product card's "Get Quote" pre-fills the description and focuses it.
  useEffect(
    () =>
      onQuoteRequest(({ category }) => {
        setSubmitted(false);
        setErrors((previous) => ({ ...previous, description: undefined }));
        setValues((previous) => ({
          ...previous,
          description: quoteMessage(category),
        }));
        window.setTimeout(
          () => descriptionRef.current?.focus({ preventScroll: true }),
          450,
        );
      }),
    [],
  );

  const update = (key: keyof FormValues) => (value: string) => {
    setValues((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) =>
      previous[key] ? { ...previous, [key]: undefined } : previous,
    );
  };

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = (Object.keys(nextErrors) as Array<keyof FormValues>)[0];
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    // TODO: POST these values to app/api/enquiry/route.ts (not built in this
    // MVP) and only show the success panel once the request resolves. Handle
    // the failure case with an inline error above the submit button.
    setSubmitted(true);
  }

  function reset() {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitted(false);
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-line bg-surface py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* ── Details ── */}
          <div>
            <Reveal>
              <p className="eyebrow text-accent">{contact.eyebrow}</p>
              <h2 className="mt-4 text-[1.875rem] leading-[1.1] font-extrabold tracking-[-0.025em] text-balance sm:text-[2.5rem]">
                {contact.heading}
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <dl className="mt-8">
                <Detail label="Contact Person">
                  <span className="font-medium">{contact.person}</span>
                  <span className="block pt-0.5 text-sm text-muted">
                    {contact.role}
                  </span>
                </Detail>

                <Detail label="Address">
                  <address className="leading-relaxed not-italic">
                    {contact.address}
                  </address>
                  <ButtonLink
                    href={contact.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="quiet"
                    className="mt-2"
                  >
                    {contact.directionsLabel}
                  </ButtonLink>
                </Detail>

                <Detail label={contact.callLabel}>
                  <a
                    href={company.phoneHref}
                    className="font-display text-xl font-bold tracking-[-0.01em] transition-colors hover:text-accent"
                  >
                    {company.phone}
                  </a>
                </Detail>
              </dl>
            </Reveal>
          </div>

          {/* ── Form ── */}
          <Reveal delay={0.06}>
            <div className="rounded-card border border-line bg-page p-6 shadow-card sm:p-8 lg:p-10">
              <AnimatePresence mode="wait" initial={false}>
                {submitted ? (
                  <motion.div
                    key="success"
                    variants={panel}
                    data-reveal=""
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="flex min-h-[25rem] flex-col items-start justify-center"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-soft"
                    >
                      <svg
                        width="26"
                        height="20"
                        viewBox="0 0 26 20"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M2 10.5l7.5 7L24 2.5"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-accent"
                        />
                      </svg>
                    </span>
                    <p
                      role="status"
                      className="mt-6 font-display text-2xl leading-tight font-extrabold tracking-[-0.02em] text-balance sm:text-3xl"
                    >
                      {contact.successMessage}
                    </p>
                    <p className="pt-3 text-muted">
                      We will get back to you shortly.
                    </p>
                    <Button
                      type="button"
                      onClick={reset}
                      variant="outline"
                      className="mt-8"
                    >
                      Send another enquiry
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    ref={formRef}
                    noValidate
                    onSubmit={handleSubmit}
                    variants={panel}
                    data-reveal=""
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="grid gap-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
                      <Field name="title" label="Title">
                        <div className="relative">
                          <select
                            id="title"
                            name="title"
                            value={values.title}
                            onChange={(event) =>
                              update("title")(event.target.value)
                            }
                            className={`${CONTROL_CLASS} cursor-pointer appearance-none pr-9`}
                          >
                            {contact.titles.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted"
                          >
                            <svg
                              width="10"
                              height="6"
                              viewBox="0 0 10 6"
                              fill="none"
                            >
                              <path
                                d="M1 1l4 4 4-4"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </div>
                      </Field>

                      <Field name="name" label="Your Name" error={errors.name}>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Full name"
                          value={values.name}
                          onChange={(event) => update("name")(event.target.value)}
                          aria-invalid={errors.name ? true : undefined}
                          aria-describedby={errors.name ? "name-error" : undefined}
                          className={CONTROL_CLASS}
                        />
                      </Field>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field
                        name="mobile"
                        label="Your Mobile Number"
                        error={errors.mobile}
                      >
                        <input
                          id="mobile"
                          name="mobile"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="10-digit number"
                          value={values.mobile}
                          onChange={(event) =>
                            update("mobile")(event.target.value)
                          }
                          aria-invalid={errors.mobile ? true : undefined}
                          aria-describedby={
                            errors.mobile ? "mobile-error" : undefined
                          }
                          className={CONTROL_CLASS}
                        />
                      </Field>

                      <Field name="email" label="Your Email" error={errors.email}>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="name@company.com"
                          value={values.email}
                          onChange={(event) =>
                            update("email")(event.target.value)
                          }
                          aria-invalid={errors.email ? true : undefined}
                          aria-describedby={
                            errors.email ? "email-error" : undefined
                          }
                          className={CONTROL_CLASS}
                        />
                      </Field>
                    </div>

                    <Field
                      name="description"
                      label="Description"
                      error={errors.description}
                    >
                      <textarea
                        id="description"
                        name="description"
                        ref={descriptionRef}
                        rows={5}
                        placeholder="Profile type, material, dimensions, quantity"
                        value={values.description}
                        onChange={(event) =>
                          update("description")(event.target.value)
                        }
                        aria-invalid={errors.description ? true : undefined}
                        aria-describedby={
                          errors.description ? "description-error" : undefined
                        }
                        className={`${CONTROL_CLASS} resize-y leading-relaxed`}
                      />
                    </Field>

                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <Button type="submit" variant="solid">
                        Send Enquiry
                      </Button>
                      <span className="text-sm text-muted">
                        Or call {company.phone}
                      </span>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
