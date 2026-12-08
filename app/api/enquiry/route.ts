import {
  DRAWING_MAX_BYTES,
  ENQUIRY_FIELDS,
  fieldLabels,
  hasErrors,
  normaliseEnquiry,
  validateDrawing,
  validateEnquiry,
} from "@/lib/enquiry";

/**
 * POST /api/enquiry
 *
 * Validates an enquiry and logs it. Validation uses the same module as the
 * browser form, and re-runs here in full: the client check is a courtesy to
 * the person filling the form, never a security boundary.
 *
 * TODO(client): wire an email provider. Everything below the "deliver"
 * comment is the only part that needs to change — add the provider call,
 * set its API key in the Vercel project's environment variables, and send to
 * the enquiries mailbox in content/company.ts.
 *
 * Suggested providers: Resend, Postmark, AWS SES. Whichever is chosen, send
 * from a domain with SPF and DKIM set up, or the mail will land in spam.
 *
 * Until then the payload is written to the server log, which on Vercel means
 * the function's log stream — so nothing is lost while the provider is being
 * set up, but nobody is notified either. Do not go live on this.
 */

/** Reject obviously oversized bodies before reading them into memory. */
const MAX_BODY_BYTES = DRAWING_MAX_BYTES + 64 * 1024;

type Ok = { ok: true };
type Fail = {
  ok: false;
  message: string;
  errors?: Record<string, string>;
};

function json(body: Ok | Fail, status: number) {
  return Response.json(body, {
    status,
    headers: {
      // An enquiry response is never cacheable.
      "cache-control": "no-store",
    },
  });
}

export async function POST(request: Request) {
  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_BODY_BYTES) {
    return json(
      { ok: false, message: "That request is too large." },
      413,
    );
  }

  const contentType = request.headers.get("content-type") ?? "";

  let fields: Record<string, unknown> = {};
  let drawing: File | null = null;

  try {
    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();

      for (const field of ENQUIRY_FIELDS) {
        const value = form.get(field);
        fields[field] = typeof value === "string" ? value : "";
      }

      const file = form.get("drawing");
      drawing = file instanceof File && file.size > 0 ? file : null;
    } else if (contentType.includes("application/json")) {
      const body = await request.json();
      fields = body && typeof body === "object" ? body : {};
    } else {
      return json(
        { ok: false, message: "Unsupported content type." },
        415,
      );
    }
  } catch {
    return json({ ok: false, message: "That request could not be read." }, 400);
  }

  const payload = normaliseEnquiry(fields);
  const errors = validateEnquiry(payload);

  const drawingError = validateDrawing(drawing);
  if (drawingError) errors.drawing = drawingError;

  if (hasErrors(errors)) {
    return json(
      {
        ok: false,
        message: "Please correct the highlighted fields.",
        errors: errors as Record<string, string>,
      },
      422,
    );
  }

  // ── deliver ─────────────────────────────────────────────────────────────
  // TODO(client): replace this log with a transactional email send.
  //
  //   import { Resend } from "resend";
  //   const resend = new Resend(process.env.RESEND_API_KEY);
  //   await resend.emails.send({
  //     from: "website@<your-domain>",
  //     to: company.email.display,
  //     replyTo: payload.email,
  //     subject: `Enquiry — ${payload.company || payload.name}`,
  //     text: summary,
  //     attachments: drawing
  //       ? [{ filename: drawing.name, content: Buffer.from(await drawing.arrayBuffer()) }]
  //       : undefined,
  //   });
  //
  // Until a provider is wired up, consider this endpoint non-delivering.

  const summary = ENQUIRY_FIELDS.map(
    (field) => `${fieldLabels[field]}: ${payload[field] || "—"}`,
  ).join("\n");

  // File *metadata* only. The bytes are never logged.
  const attachment = drawing
    ? `${drawing.name} (${drawing.type || "unknown type"}, ${Math.round(
        drawing.size / 1024,
      )} KB)`
    : "none";

  console.info(
    [
      "─── Enquiry received ───",
      `Received: ${new Date().toISOString()}`,
      summary,
      `Drawing: ${attachment}`,
      "NOT DELIVERED — no email provider configured. See the TODO in app/api/enquiry/route.ts.",
    ].join("\n"),
  );

  return json({ ok: true }, 200);
}

/** Anything other than POST on this path is a mistake worth naming. */
export async function GET() {
  return json(
    { ok: false, message: "Send enquiries with POST." },
    405,
  );
}
