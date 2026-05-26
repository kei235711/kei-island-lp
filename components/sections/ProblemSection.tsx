import { FadeIn } from "@/components/FadeIn";
import { Section } from "@/components/Section";
import { problemItems } from "@/lib/landing-data";

export function ProblemSection() {
  return (
    <Section
      id="problems"
      tone="ivory"
      eyebrow="INVESTMENT ISSUES"
      title="都心不動産の好機は、情報と判断速度で決まります。"
      description="資産1億円以上の方ほど、購入価格だけでなく、将来価値・税務・出口戦略まで含めた総合判断が必要です。"
    >
      <div className="grid gap-5 md:grid-cols-3">
        {problemItems.map((item, index) => (
          <FadeIn key={item} delay={index === 0 ? "none" : index === 1 ? "sm" : "md"}>
            <div className="h-full border border-navy/10 bg-white p-6 shadow-luxury">
              <p className="mb-5 font-serif text-4xl font-semibold text-gold">
                0{index + 1}
              </p>
              <p className="text-base leading-8 text-ink/78">{item}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
