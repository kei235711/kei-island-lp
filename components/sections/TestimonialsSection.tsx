import { FadeIn } from "@/components/FadeIn";
import { Section } from "@/components/Section";
import { testimonials } from "@/lib/landing-data";

export function TestimonialsSection() {
  return (
    <Section
      eyebrow="CLIENT VOICES"
      title="資産背景に合わせた提案が、信頼につながっています。"
      description="掲載している声はポートフォリオ用に作成した架空の内容です。"
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <FadeIn key={testimonial.name} delay={index === 1 ? "sm" : index === 2 ? "md" : "none"}>
            <article className="h-full border border-navy/10 bg-white p-7 shadow-[0_18px_60px_rgba(10,30,63,0.08)]">
              <p className="font-serif text-5xl leading-none text-gold">“</p>
              <p className="mt-2 text-sm leading-8 text-ink/76">{testimonial.quote}</p>
              <div className="mt-7 border-t border-navy/10 pt-5">
                <p className="font-semibold text-navy">{testimonial.name}</p>
                <p className="mt-1 text-sm text-ink/54">{testimonial.age}</p>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
