export default function Marquee({ items }) {
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-outline-variant/30 bg-surface-container-lowest py-5">
      <div className="flex w-max animate-marquee">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-6 px-6 text-label-lg uppercase tracking-widest text-on-surface-variant whitespace-nowrap"
          >
            {item}
            <span className="text-primary text-xl">&#10022;</span>
          </span>
        ))}
      </div>
    </div>
  );
}
