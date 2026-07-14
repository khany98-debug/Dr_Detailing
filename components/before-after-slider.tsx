"use client";

import Image from "next/image";
import { useState } from "react";

type BeforeAfterSliderProps = {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
};

export function BeforeAfterSlider({
  before,
  after,
  beforeAlt,
  afterAlt,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[0.5rem] border border-[rgba(201,168,102,.18)] bg-[#11100d]">
      <Image src={before} alt={beforeAlt} fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
        <Image src={after} alt={afterAlt} fill sizes="100vw" className="object-cover" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-[var(--gold-bright)]" style={{ left: `${position}%` }} />
      <input
        type="range"
        min="0"
        max="100"
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label="Compare before and after images"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
      <span className="absolute bottom-4 left-4 rounded-full border border-[rgba(225,195,126,.35)] bg-black/65 px-3 py-1.5 text-[0.62rem] font-bold tracking-[0.13em] text-[var(--gold-bright)] uppercase">
        Before
      </span>
      <span className="absolute right-4 bottom-4 rounded-full bg-[var(--gold-bright)] px-3 py-1.5 text-[0.62rem] font-bold tracking-[0.13em] text-[#0b0906] uppercase">
        After
      </span>
    </div>
  );
}
