/**
 * Thin technical gridlines. Decorative: aria-hidden and non-interactive.
 * Rendered as a static SVG-free div stack so it costs nothing to paint.
 */
export default function GridLines({
  /** Number of vertical guides. */
  columns = 12,
  className = "",
}: {
  columns?: number;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    >
      <div className="shell h-full">
        <div
          className="grid h-full"
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: columns }, (_, index) => (
            <div
              key={index}
              className="border-l border-line/60 last:border-r"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
