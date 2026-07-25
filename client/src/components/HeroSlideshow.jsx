import { useEffect, useState } from 'react';

const GOLD = '#705900';
const GOLD_LIGHT = '#e6c359';
const GOLD_PALE = '#ffe087';
const CREAM = '#fbf2e6';
const CREAM_DEEP = '#f0e7db';
const INK = '#1f1b14';
const SLATE = '#4d4636';
const SKY = '#186585';

function FlowDiagramSlide() {
  return (
    <svg viewBox="0 0 800 500" className="w-full h-full">
      <rect width="800" height="500" rx="24" fill={CREAM} />

      {/* connecting flow paths */}
      <path
        d="M 260 190 C 380 120, 420 120, 540 190"
        fill="none"
        stroke={GOLD_LIGHT}
        strokeWidth="3"
        opacity="0.6"
      />
      <path
        d="M 260 310 C 380 380, 420 380, 540 310"
        fill="none"
        stroke={GOLD_LIGHT}
        strokeWidth="3"
        opacity="0.6"
      />

      {/* left browser card: landing form */}
      <g>
        <rect x="60" y="90" width="240" height="320" rx="18" fill="#ffffff" stroke={CREAM_DEEP} strokeWidth="2" />
        <rect x="60" y="90" width="240" height="34" rx="18" fill={CREAM_DEEP} />
        <circle cx="80" cy="107" r="4" fill={GOLD} opacity="0.5" />
        <circle cx="94" cy="107" r="4" fill={GOLD} opacity="0.3" />
        <text x="112" y="112" fontSize="11" fill={SLATE} fontFamily="Hanken Grotesk, sans-serif">
          LeadDesk Mini
        </text>
        <text x="80" y="150" fontSize="14" fontWeight="700" fill={INK} fontFamily="Hanken Grotesk, sans-serif">
          Contact Sales
        </text>
        <text x="80" y="175" fontSize="9" fill={SLATE} fontFamily="Hanken Grotesk, sans-serif">
          Name
        </text>
        <rect x="80" y="182" width="180" height="20" rx="6" fill={CREAM} stroke={CREAM_DEEP} />
        <text x="80" y="218" fontSize="9" fill={SLATE} fontFamily="Hanken Grotesk, sans-serif">
          Email
        </text>
        <rect x="80" y="225" width="180" height="20" rx="6" fill={CREAM} stroke={CREAM_DEEP} />
        <text x="80" y="261" fontSize="9" fill={SLATE} fontFamily="Hanken Grotesk, sans-serif">
          Message
        </text>
        <rect x="80" y="268" width="180" height="44" rx="6" fill={CREAM} stroke={CREAM_DEEP} />
        <rect x="80" y="326" width="180" height="30" rx="8" fill={GOLD} />
        <text
          x="170"
          y="345"
          fontSize="11"
          fontWeight="700"
          fill="#ffffff"
          textAnchor="middle"
          fontFamily="Hanken Grotesk, sans-serif"
        >
          Submit
        </text>
      </g>

      {/* right browser card: admin dashboard */}
      <g>
        <rect x="500" y="70" width="260" height="360" rx="18" fill="#ffffff" stroke={CREAM_DEEP} strokeWidth="2" />
        <rect x="500" y="70" width="260" height="34" rx="18" fill={GOLD} />
        <circle cx="740" cy="87" r="8" fill="#ffffff" opacity="0.85" />
        <text x="520" y="92" fontSize="11" fontWeight="700" fill="#ffffff" fontFamily="Hanken Grotesk, sans-serif">
          Admin · Protected
        </text>
        <rect x="516" y="116" width="228" height="22" rx="8" fill={CREAM} />
        <text x="524" y="131" fontSize="9" fill={SLATE} fontFamily="Hanken Grotesk, sans-serif">
          Search leads…
        </text>

        {[
          { y: 152, name: 'Julianne Smith', status: 'New', color: SKY },
          { y: 186, name: 'Marcus Knight', status: 'Contacted', color: GOLD },
          { y: 220, name: 'Alisa Reed', status: 'Closed', color: SLATE },
          { y: 254, name: 'Priya Nair', status: 'New', color: SKY },
          { y: 288, name: 'Devon Cole', status: 'Contacted', color: GOLD },
        ].map((row) => (
          <g key={row.name}>
            <text x="516" y={row.y} fontSize="10" fill={INK} fontFamily="Hanken Grotesk, sans-serif">
              {row.name}
            </text>
            <rect x="672" y={row.y - 11} width="66" height="16" rx="8" fill={row.color} opacity="0.15" />
            <text
              x="705"
              y={row.y}
              fontSize="8"
              fontWeight="700"
              fill={row.color}
              textAnchor="middle"
              fontFamily="Hanken Grotesk, sans-serif"
            >
              {row.status.toUpperCase()}
            </text>
          </g>
        ))}

        <rect x="516" y="360" width="100" height="52" rx="10" fill={CREAM} />
        <text x="526" y="376" fontSize="8" fill={SLATE} fontFamily="Hanken Grotesk, sans-serif">
          Total Leads
        </text>
        <text x="526" y="398" fontSize="18" fontWeight="700" fill={GOLD} fontFamily="Hanken Grotesk, sans-serif">
          183
        </text>

        <rect x="628" y="360" width="116" height="52" rx="10" fill={CREAM} />
        <text x="638" y="376" fontSize="8" fill={SLATE} fontFamily="Hanken Grotesk, sans-serif">
          Conversions
        </text>
        <text x="638" y="398" fontSize="18" fontWeight="700" fill={GOLD} fontFamily="Hanken Grotesk, sans-serif">
          335
        </text>
      </g>

      {/* floating badge icons on the connecting curves */}
      <g>
        <circle cx="400" cy="145" r="20" fill={GOLD} />
        <path d="M 392 148 l 6 -8 l 5 5 l 9 -12" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g>
        <circle cx="400" cy="355" r="20" fill={SKY} />
        <circle cx="393" cy="350" r="3.5" fill="#fff" />
        <circle cx="407" cy="350" r="3.5" fill="#fff" />
        <path d="M 392 361 q 8 6 16 0" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function AbstractTechSlide() {
  const dots = [
    [90, 60], [150, 130], [640, 90], [700, 160], [60, 300],
    [730, 340], [400, 40], [420, 440], [180, 420], [600, 430],
  ];

  return (
    <svg viewBox="0 0 800 500" className="w-full h-full">
      <defs>
        <linearGradient id="techBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={INK} />
          <stop offset="55%" stopColor={GOLD} stopOpacity="0.55" />
          <stop offset="100%" stopColor={GOLD_PALE} stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" rx="24" fill="url(#techBg)" />

      {/* geometric texture */}
      <polygon points="100,420 220,340 220,460" fill="#ffffff" opacity="0.04" />
      <rect x="560" y="60" width="140" height="140" fill="#ffffff" opacity="0.04" transform="rotate(20 630 130)" />
      <circle cx="650" cy="380" r="70" fill={GOLD_LIGHT} opacity="0.08" />

      {/* flowing lines */}
      <path d="M 40 320 C 200 300, 260 300, 340 320" stroke={GOLD_LIGHT} strokeWidth="2" fill="none" opacity="0.7" />
      <path d="M 40 340 C 200 360, 260 360, 340 340" stroke={GOLD_LIGHT} strokeWidth="2" fill="none" opacity="0.5" />
      <path d="M 460 300 C 560 260, 620 260, 730 220" stroke={GOLD_LIGHT} strokeWidth="2" fill="none" opacity="0.7" />
      <path d="M 460 330 C 560 350, 620 350, 730 300" stroke={GOLD_LIGHT} strokeWidth="2" fill="none" opacity="0.5" />

      {/* funnel */}
      <g transform="translate(230,300)">
        <polygon points="0,0 90,0 60,60 30,60" fill="none" stroke="#fff" strokeWidth="3" opacity="0.9" />
      </g>

      {/* database cylinder */}
      <g transform="translate(370,290)">
        <ellipse cx="35" cy="10" rx="35" ry="12" fill="none" stroke="#fff" strokeWidth="3" opacity="0.9" />
        <path d="M 0 10 L 0 60 A 35 12 0 0 0 70 60 L 70 10" fill="none" stroke="#fff" strokeWidth="3" opacity="0.9" />
        <path d="M 0 35 A 35 12 0 0 0 70 35" fill="none" stroke="#fff" strokeWidth="2" opacity="0.6" />
      </g>

      {/* chart / browser icon */}
      <g transform="translate(680,190)">
        <rect x="0" y="0" width="60" height="46" rx="8" fill="none" stroke="#fff" strokeWidth="3" opacity="0.9" />
        <path d="M 10 32 L 22 20 L 32 28 L 50 12" stroke={GOLD_LIGHT} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </g>

      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 4 : 2.5} fill="#ffffff" opacity={0.35 + (i % 3) * 0.15} />
      ))}
    </svg>
  );
}

const SLIDES = [FlowDiagramSlide, AbstractTechSlide];

export default function HeroSlideshow({ className = '' }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`relative rounded-[32px] overflow-hidden soft-shadow border border-outline-variant/30 ${className}`}>
      {SLIDES.map((Slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            opacity: i === index ? 1 : 0,
            transform: i === index ? 'scale(1)' : 'scale(1.04)',
          }}
          aria-hidden={i !== index}
        >
          <Slide />
        </div>
      ))}
      {/* spacer to establish aspect ratio since children are absolutely positioned */}
      <div className="aspect-[8/5]" />

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Show slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === index ? 'w-6 bg-primary' : 'w-1.5 bg-primary/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
