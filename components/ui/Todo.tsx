/**
 * A visible placeholder marker.
 *
 * The brief asked for every unverified fact to be built as a component and
 * filled with a clearly marked placeholder. This renders as a dashed spec-sheet
 * field rather than looking like a rendering bug, so the page can be shown to
 * the client while the gaps are still obvious.
 *
 * Search the repo for `<Todo` or `todo: true` to find every one.
 */
export default function Todo({
  children = "TODO",
  title,
}: {
  children?: React.ReactNode;
  title?: string;
}) {
  return (
    <span
      title={title ?? "Awaiting content from the client"}
      className="label inline-flex items-center gap-1.5 border border-dashed border-accent/60 px-2 py-1 align-middle text-accent"
    >
      <span aria-hidden="true" className="block size-1 bg-accent" />
      {children}
    </span>
  );
}
