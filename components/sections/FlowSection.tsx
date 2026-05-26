import { FadeIn } from "@/components/FadeIn";
import { Section } from "@/components/Section";
import { flowItems } from "@/lib/landing-data";

export function FlowSection() {
  return (
    <Section
      id="flow"
      tone="navy"
      eyebrow="CONSULTATION FLOW"
      title="ご相談から購入後まで、4ステップで伴走。"
      description="多忙な経営者・士業・役員の方でも判断しやすいよう、情報整理と比較検討を専属担当がリードします。"
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {flowItems.map((item, index) => (
          <FadeIn key={item.step} delay={index % 2 === 0 ? "none" : "sm"}>
            <article className="h-full border border-white/14 bg-white/8 p-6">
              <p className="font-serif text-4xl font-semibold text-gold">{item.step}</p>
              <h3 className="mt-8 font-serif text-2xl font-semibold text-white">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-white/68">{item.description}</p>
            </article>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
