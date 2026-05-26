import { FadeIn } from "@/components/FadeIn";
import { Section } from "@/components/Section";
import { serviceItems } from "@/lib/landing-data";

export function ServicesSection() {
  return (
    <Section
      id="services"
      eyebrow="SERVICES"
      title="純富裕層の意思決定に必要な4つの支援。"
      description="都心特化の物件選定から購入後の運用・売却まで、専属コンシェルジュがワンストップで伴走します。"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {serviceItems.map((item, index) => (
          <FadeIn key={item.title} delay={index % 2 === 0 ? "none" : "sm"}>
            <article className="flex h-full flex-col border border-navy/10 bg-white p-6 shadow-[0_18px_60px_rgba(10,30,63,0.08)] transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-luxury">
              <span className="mb-8 inline-flex size-12 items-center justify-center rounded-full bg-navy font-serif text-lg font-semibold text-gold">
                {item.label}
              </span>
              <h3 className="font-serif text-2xl font-semibold text-navy">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-ink/70">{item.description}</p>
            </article>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
