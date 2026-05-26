import { Button } from "@/components/Button";
import { FadeIn } from "@/components/FadeIn";

export function FinalCtaSection() {
  return (
    <section id="contact" className="bg-white px-5 py-20 sm:px-8 sm:py-28">
      <FadeIn>
        <div className="mx-auto max-w-6xl bg-navy px-6 py-12 text-white shadow-[0_30px_90px_rgba(10,30,63,0.2)] sm:px-10 sm:py-16 lg:px-14">
          <p className="text-xs font-bold tracking-[0.28em] text-gold">PRIVATE CONSULTATION</p>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h2 className="font-serif text-3xl font-semibold leading-tight sm:text-5xl">
                都心マンション投資の次の一手を、無料で整理しませんか。
              </h2>
              <p className="mt-5 max-w-3xl text-base leading-8 text-white/72">
                希望エリア、資産背景、保有期間に合わせて、AI予測レポートと非公開物件の紹介方針をご提案します。
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button href="mailto:portfolio@example.com" size="lg" className="w-full sm:w-auto">
                無料個別相談を予約する
              </Button>
              <Button href="#company" variant="secondary" size="lg" className="w-full sm:w-auto">
                会社概要を見る
              </Button>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
