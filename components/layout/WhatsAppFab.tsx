import { company } from "@/content/company";

/**
 * Floating WhatsApp enquiry button.
 *
 * TODO(client): supply the WhatsApp business number in content/company.ts.
 * While the number is a placeholder the button carries a visible TODO marker
 * so nobody mistakes it for live.
 */
export default function WhatsAppFab() {
  const message = encodeURIComponent(
    `Hello ${company.shortName}, I would like to enquire about rubber extrusion profiles.`,
  );

  return (
    <a
      href={`https://wa.me/${company.whatsapp.number}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed right-5 bottom-5 z-40 flex items-center gap-3 border border-dim bg-surface px-4 py-3 shadow-lg transition-colors duration-base hover:border-accent sm:right-8 sm:bottom-8"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-5 shrink-0 text-accent"
        fill="currentColor"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm0 18.02h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.19-.31a8.18 8.18 0 0 1-1.26-4.35c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.26.86 5.82 2.41a8.17 8.17 0 0 1 2.41 5.83c0 4.54-3.7 8.2-8.25 8.2Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.39.11-.51.14-.14.29-.33.43-.5.1-.12.16-.22.24-.37.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.41-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.73 2.64 4.19 3.7.59.26 1.04.41 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29Z" />
      </svg>

      <span className="label hidden text-ink transition-colors duration-base group-hover:text-accent sm:inline">
        WhatsApp
      </span>

      {company.whatsapp.todo ? (
        <span
          title="Awaiting the real WhatsApp number"
          className="label border border-dashed border-accent/60 px-1.5 py-0.5 text-accent"
        >
          TODO
        </span>
      ) : null}

      <span className="sr-only">
        Message {company.shortName} on WhatsApp — opens in a new tab
      </span>
    </a>
  );
}
