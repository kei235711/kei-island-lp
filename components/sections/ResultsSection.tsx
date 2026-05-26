import { FadeIn } from "@/components/FadeIn";
import { Section } from "@/components/Section";
import { resultItems } from "@/lib/landing-data";

export function ResultsSection() {
  return (
    <Section
      id="results"
      tone="ivory"
      eyebrow="TRACK RECORD"
      title="都心資産に向き合い続けてきた実績。"
      description="創業2015年。購入前の選定から購入後の運用まで、長期保有に耐える資産形成を支援しています。"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {resultItems.map((item, index) => (
          <FadeIn key={item.label} delay={index % 2 === 0 ? "none" : "sm"}>
            <div className="border border-navy/10 bg-white p-6 text-center shadow-luxury">
              <p className="text-sm font-semibold text-ink/56">{item.label}</p>
              <p className="mt-4 font-serif text-5xl font-semibold text-navy">
                {item.value}
                <span className="ml-1 text-xl text-gold">{item.unit}</span>
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
