import { Reveal } from "@/components/motion/reveal";

const steps = [
  {
    title: "Inspect",
    description: "Understand the vehicle, its condition and the finish you want to achieve.",
  },
  {
    title: "Prepare",
    description: "Clean methodically and ready every surface for the work that follows.",
  },
  {
    title: "Refine",
    description: "Improve clarity, depth and gloss where the chosen service calls for it.",
  },
  {
    title: "Protect",
    description: "Finish with the appropriate wax, coating or maintenance approach.",
  },
];

export function ProcessTimeline() {
  return (
    <ol className="mt-16 grid border-t border-white/12 md:grid-cols-2 xl:grid-cols-4">
      {steps.map((step, index) => (
        <Reveal
          as="li"
          key={step.title}
          delay={index * 0.06}
          className="relative border-b border-white/12 py-9 pr-8 md:border-r md:pl-8 md:first:pl-0 xl:border-b-0"
        >
          <span className="absolute top-[-4px] left-0 size-2 rounded-full bg-white md:left-8 md:first:left-0" />
          <span className="text-[0.62rem] font-bold tracking-[0.16em] text-white/55 uppercase">
            0{index + 1}
          </span>
          <h3 className="font-display mt-12 text-4xl font-medium tracking-[-0.045em]">
            {step.title}
          </h3>
          <p className="mt-5 text-sm leading-7 text-white/50">{step.description}</p>
        </Reveal>
      ))}
    </ol>
  );
}
