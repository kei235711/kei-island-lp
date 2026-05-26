import { FadeIn } from "@/components/FadeIn";
import { Section } from "@/components/Section";
import { companyRows } from "@/lib/landing-data";

export function CompanySection() {
  return (
    <Section
      id="company"
      tone="ivory"
      eyebrow="COMPANY"
      title="会社概要"
      description="株式会社けいアイランドは、本LPのために設定した架空の不動産投資会社です。"
    >
      <FadeIn>
        <div className="overflow-hidden border border-navy/10 bg-white shadow-luxury">
          <dl className="divide-y divide-navy/10">
            {companyRows.map(([term, description]) => (
              <div key={term} className="grid gap-2 px-5 py-5 sm:grid-cols-[180px_1fr] sm:px-8">
                <dt className="text-sm font-bold text-navy">{term}</dt>
                <dd className="text-sm leading-7 text-ink/72">{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </FadeIn>
    </Section>
  );
}
