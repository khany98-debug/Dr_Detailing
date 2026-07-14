import { Plus } from "lucide-react";

type FAQ = { question: string; answer: string };

export function FAQList({ faqs }: { faqs: FAQ[] }) {
  return (
    <div className="border-t border-white/12">
      {faqs.map((faq, index) => (
        <details key={faq.question} className="group border-b border-white/12">
          <summary className="flex min-h-24 cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
            <span className="flex items-start gap-4">
              <span className="mt-1 text-[0.58rem] font-semibold tracking-[0.12em] text-white/55">
                0{index + 1}
              </span>
              <span className="font-display text-xl font-medium tracking-[-0.025em] md:text-2xl">
                {faq.question}
              </span>
            </span>
            <Plus className="size-4 shrink-0 text-white/50 transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <div className="max-w-3xl pb-8 pl-10 text-sm leading-7 text-white/52 md:text-base md:leading-8">
            {faq.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
