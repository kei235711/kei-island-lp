"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/Button";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy/92 text-white shadow-[0_10px_40px_rgba(10,30,63,0.18)] backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="#top"
          className="flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          aria-label={`${siteConfig.name} トップへ`}
          onClick={() => setIsOpen(false)}
        >
          <span className="grid size-10 place-items-center rounded-full border border-gold/70 bg-gold text-sm font-bold text-navy">
            KI
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-base font-semibold tracking-[0.08em]">
              {siteConfig.shortName}
            </span>
            <span className="block text-[10px] font-semibold tracking-[0.26em] text-white/56">
              URBAN ASSET ADVISORY
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="メインナビゲーション">
          {siteConfig.navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-white/74 transition hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href="#contact" size="sm">
            無料相談
          </Button>
        </div>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border border-white/20 text-white transition hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold lg:hidden"
          aria-label={isOpen ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          <span className="relative block h-4 w-5" aria-hidden="true">
            <span
              className={cn(
                "absolute left-0 top-0 h-px w-5 bg-current transition",
                isOpen && "translate-y-2 rotate-45"
              )}
            />
            <span
              className={cn(
                "absolute left-0 top-2 h-px w-5 bg-current transition",
                isOpen && "opacity-0"
              )}
            />
            <span
              className={cn(
                "absolute bottom-0 left-0 h-px w-5 bg-current transition",
                isOpen && "-translate-y-[7px] -rotate-45"
              )}
            />
          </span>
        </button>
      </div>

      <div
        className={cn(
          "grid overflow-hidden border-t border-white/10 bg-navy transition-all duration-300 lg:hidden",
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="min-h-0">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5" aria-label="モバイルナビゲーション">
            {siteConfig.navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-2 py-3 text-sm font-semibold text-white/78 transition hover:bg-white/10 hover:text-gold"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button href="#contact" className="mt-3 w-full" onClick={() => setIsOpen(false)}>
              無料個別相談
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
