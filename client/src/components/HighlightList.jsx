import { useEffect, useRef, useState } from 'react';

export default function HighlightList({ items }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.index);
            setActiveIndex(idx);
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    refs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, [items]);

  return (
    <div className="space-y-1">
      {items.map((item, i) => (
        <div
          key={item}
          ref={(node) => {
            refs.current[i] = node;
          }}
          data-index={i}
          className="flex items-center gap-sm py-3 transition-all duration-500"
        >
          <span
            className={`h-px transition-all duration-500 ${
              activeIndex === i ? 'w-10 bg-primary' : 'w-5 bg-outline-variant'
            }`}
          />
          <span
            className={`transition-all duration-500 ${
              activeIndex === i
                ? 'text-headline-md text-on-background'
                : 'text-body-lg text-on-surface-variant/50'
            }`}
          >
            {item}
          </span>
        </div>
      ))}
    </div>
  );
}
