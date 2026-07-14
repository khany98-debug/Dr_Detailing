import { Plus } from "lucide-react";

type FAQ = { question: string; answer: string };

export function FAQList({ faqs }: { faqs: FAQ[] }) {
  return (
    <div className="border-t border-[rgba(201,168,102,.22)]">
      {faqs.map((faq, index) => (
        <details key={faq.question} className="group border-b border-[rgba(201,168,102,.18)]">
          <summary className="flex min-h-24 cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
            <span className="flex items-start gap-4">
              <span className="mt-1 text-[0.64rem] font-semibold tracking-[0.12em] text-[var(--gold-bright)]">
                0{index + 1}
              </span>
              <span className="font-display text-xl font-medium tracking-[-0.025em] md:text-2xl">
                {faq.question}
              </span>
            </span>
            <Plus className="size-4 shrink-0 text-[var(--gold-bright)] transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <div className="text-readable max-w-3xl pb-8 pl-10 text-sm leading-7 md:text-base md:leading-8">
            {faq.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
