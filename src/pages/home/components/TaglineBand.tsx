const items = [
  "Built to carry the load",
  "Residential plumbing",
  "Commercial infrastructure",
  "Rebuilds & repipes",
  "Drains & sewer lines",
  "Anne Arundel County, MD",
];

export default function TaglineBand() {
  return (
    <section className="bg-brand text-white overflow-hidden">
      <div className="py-4 md:py-5 flex animate-marquee whitespace-nowrap">
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0" aria-hidden={group === 1}>
            {items.map((item) => (
              <span key={`${group}-${item}`} className="flex items-center">
                <span className="font-display font-bold text-[13px] md:text-base uppercase tracking-[0.18em] px-6 md:px-8">
                  {item}
                </span>
                <span className="w-1.5 h-1.5 bg-white/50 rounded-full"></span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}