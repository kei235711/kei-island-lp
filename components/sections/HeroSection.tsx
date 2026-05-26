import Image from "next/image";
import { Button } from "@/components/Button";
import { FadeIn } from "@/components/FadeIn";
import { siteConfig } from "@/lib/site";

export function HeroSection() {
  return (
    <section id="top" className="relative min-h-[92vh] overflow-hidden bg-navy pt-[4.5rem] text-white">
      <Image
        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=85"
        alt="夕暮れの都心高層ビル群"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,30,63,0.94)_0%,rgba(10,30,63,0.78)_48%,rgba(10,30,63,0.36)_100%)]" />
      <div className="relative mx-auto grid min-h-[calc(92vh-4.5rem)] max-w-7xl items-center px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[1.08fr_0.92fr]">
        <FadeIn className="max-w-4xl">
          <p className="mb-5 text-xs font-bold tracking-[0.3em] text-gold">
            {siteConfig.name}
          </p>
          <h1 className="font-serif text-4xl font-semibold leading-tight sm:text-5xl">
            <span className="block">10年後も</span>
            <span className="block">値上がりする、</span>
            <span className="block text-gold">都心マンションだけを。</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-white/78 sm:text-xl">
            AIが導く、純富裕層のための資産防衛戦略
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button href="#contact" size="lg" className="w-full sm:w-auto">
              無料個別相談を予約する
            </Button>
            <Button href="#services" variant="secondary" size="lg" className="w-full sm:w-auto">
              資料をダウンロード
            </Button>
          </div>
        </FadeIn>

        <FadeIn delay="md" className="mt-12 lg:mt-0">
          <div className="border border-white/18 bg-white/10 p-6 shadow-[0_28px_90px_rgba(0,0,0,0.22)] backdrop-blur-xl">
            <p className="text-xs font-bold tracking-[0.26em] text-gold">PRIVATE PORTFOLIO</p>
            <div className="mt-7 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4">
              {[
                ["管理戸数", "3,847戸"],
                ["累計取引額", "1,250億円"],
                ["平均資産増加率", "年8.3%"],
                ["満足度", "98.2%"]
              ].map(([label, value]) => (
                <div key={label} className="border border-white/12 bg-navy/42 p-4">
                  <p className="text-xs text-white/58">{label}</p>
                  <p className="mt-2 font-serif text-2xl font-semibold leading-tight text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
