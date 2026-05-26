import Link from "next/link";
import { Button } from "@/components/Button";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-[4.5rem]">
        <div className="grid gap-10 border-b border-white/12 pb-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <Link href="#top" className="inline-flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full border border-gold/70 bg-gold text-sm font-bold text-navy">
                KI
              </span>
              <span>
                <span className="block font-serif text-xl font-semibold tracking-[0.08em]">
                  {siteConfig.name}
                </span>
                <span className="block text-xs font-semibold tracking-[0.24em] text-white/52">
                  URBAN ASSET ADVISORY
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/64">
              都心マンション投資の判断を、AI地価予測と専門家チームの視点から支える架空企業LPです。
            </p>
          </div>

          <nav aria-label="フッターナビゲーション">
            <p className="mb-4 text-xs font-bold tracking-[0.24em] text-gold">NAVIGATION</p>
            <div className="grid gap-3">
              {siteConfig.navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-white/70 transition hover:text-gold"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          <div>
            <p className="mb-4 text-xs font-bold tracking-[0.24em] text-gold">CONTACT</p>
            <p className="mb-5 text-sm leading-7 text-white/70">
              初回相談はオンライン・対面どちらにも対応。非公開物件の条件整理から承ります。
            </p>
            <Button href="#contact" size="sm">
              無料相談を予約
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-xs leading-6 text-white/48 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Kei Island Inc. All rights reserved.</p>
          <p>
            本サイトはポートフォリオ用に制作したサンプルLPです。株式会社けいアイランドは実在企業ではありません。
          </p>
        </div>
      </div>
    </footer>
  );
}
