interface MarqueeProps {
  items: string[];
}

export function Marquee({ items }: MarqueeProps) {
  const repeated = [...items, ...items];

  return (
    <div className="marquee-wrap" aria-label="Technology highlights">
      <div className="marquee-track">
        {repeated.map((item, idx) => (
          <span className="marquee-item" key={`${item}-${idx}`}>
            <span className="marquee-item__dot" aria-hidden="true" />
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
