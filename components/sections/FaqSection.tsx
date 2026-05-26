import { FadeIn } from "@/components/FadeIn";
import { Section } from "@/components/Section";
import { faqItems } from "@/lib/landing-data";

export function FaqSection() {
  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title="よくあるご質問"
      description="初回相談前によくいただく質問をまとめました。"
    >
      <div className="mx-auto max-w-4xl divide-y divide-navy/10 border-y border-navy/10">
        {faqItems.map((item, index) => (
          <FadeIn key={item.question} delay={index % 2 === 0 ? "none" : "sm"}>
            <details className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold text-navy">
                <span>{item.question}</span>
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-gold/50 text-gold transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 text-sm leading-8 text-ink/70">{item.answer}</p>
            </details>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
