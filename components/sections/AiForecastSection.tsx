import Image from "next/image";
import { FadeIn } from "@/components/FadeIn";
import { Section } from "@/components/Section";
import { aiFactors } from "@/lib/landing-data";

export function AiForecastSection() {
  return (
    <Section
      id="ai"
      tone="navy"
      eyebrow="AI LAND VALUE FORECAST"
      title="10年後の地価を、複数シナリオで可視化。"
      description="再開発、人口動態、成約単価、賃料推移などを統合し、都心マンションの将来価値をAIで予測します。"
    >
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <FadeIn>
          <div className="relative aspect-[4/3] overflow-hidden border border-white/14">
            <Image
              src="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=85"
              alt="高級マンションの外観"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,30,63,0.08)_0%,rgba(10,30,63,0.72)_100%)]" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
              <p className="text-xs font-bold tracking-[0.24em] text-gold">FORECAST SCORE</p>
              <p className="mt-2 font-serif text-5xl font-semibold text-white">92.4</p>
              <p className="mt-2 text-sm leading-6 text-white/70">資産性・流動性・賃貸需要を総合評価</p>
            </div>
          </div>
        </FadeIn>

        <div className="grid gap-5">
          <FadeIn delay="sm">
            <div className="border border-white/14 bg-white/8 p-6 sm:p-8">
              <h3 className="font-serif text-2xl font-semibold text-white">
                物件ごとの未来地価シミュレーション
              </h3>
              <p className="mt-4 text-sm leading-8 text-white/70">
                候補物件ごとに上振れ・標準・下振れの3シナリオを作成。購入価格、想定賃料、売却時の流動性を同じ画面で比較し、投資判断の迷いを減らします。
              </p>
            </div>
          </FadeIn>
          <FadeIn delay="md">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {aiFactors.map((factor) => (
                <div key={factor} className="border border-white/12 bg-white/6 px-4 py-4 text-sm font-semibold text-white/82">
                  {factor}
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </Section>
  );
}
