const proof = [
  "Mobile detailing",
  "Paint refinement",
  "Ceramic protection",
  "Stoke-on-Trent",
];

export function ProofStrip() {
  return (
    <div className="border-y border-white/10 bg-[#0a0d0f]">
      <div className="site-shell grid grid-cols-2 md:grid-cols-4">
        {proof.map((item, index) => (
          <div
            key={item}
            className={`flex min-h-24 items-center py-5 text-[0.64rem] font-bold tracking-[0.14em] text-white/58 uppercase md:min-h-28 md:justify-center ${
              index % 2 === 1 ? "border-l border-white/10" : ""
            } ${index > 1 ? "border-t border-white/10 md:border-t-0 md:border-l" : ""} ${
              index === 1 ? "md:border-l" : ""
            }`}
          >
            <span className="mr-3 size-1 rounded-full bg-white/50" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
