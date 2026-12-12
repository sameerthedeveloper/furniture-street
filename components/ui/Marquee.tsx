// Endless ticker strip (idea after 21st.dev marquee components). Decorative: every item is said elsewhere on the page.
export function Marquee({ items }: { items: string[] }) {
  const row = (
    <div className="marquee-row flex shrink-0 items-center gap-8 pr-8">
      {items.map((t) => (
        <span key={t} className="flex items-center gap-8 whitespace-nowrap">
          <span className="display text-2xl sm:text-3xl">{t}</span>
          <span className="size-2.5 rotate-45 bg-marigold" />
        </span>
      ))}
    </div>
  );
  return (
    <div aria-hidden="true" className="marquee group flex overflow-hidden bg-ink py-4 text-limewash">
      {row}
      {row}
    </div>
  );
}
