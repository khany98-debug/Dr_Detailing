const proof = [
  "Mobile service",
  "Stoke-on-Trent",
  "Real vehicles",
  "Care up to four weeks",
];

export function ProofStrip() {
  return (
    <div className="premium-surface border-y border-[rgba(201,168,102,.18)]">
      <div className="site-shell grid grid-cols-2 md:grid-cols-4">
        {proof.map((item, index) => (
          <div
            key={item}
            className={`flex min-h-24 items-center py-5 text-[0.68rem] font-bold tracking-[0.14em] text-white/72 uppercase md:min-h-28 md:justify-center ${
              index % 2 === 1 ? "border-l border-[rgba(201,168,102,.16)]" : ""
            } ${index > 1 ? "border-t border-[rgba(201,168,102,.16)] md:border-t-0 md:border-l" : ""} ${
              index === 1 ? "md:border-l" : ""
            }`}
          >
            <span className="mr-3 size-1.5 rounded-full bg-[var(--gold-bright)] shadow-[0_0_10px_rgba(225,195,126,.45)]" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
