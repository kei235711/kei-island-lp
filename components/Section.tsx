import type { ReactNode } from "react";
import { FadeIn } from "@/components/FadeIn";
import { cn } from "@/lib/utils";

type SectionTone = "white" | "ivory" | "navy";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  tone?: SectionTone;
  className?: string;
  containerClassName?: string;
};

const toneClasses: Record<SectionTone, string> = {
  white: "bg-white text-ink",
  ivory: "bg-ivory text-ink",
  navy: "bg-navy text-white"
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  tone = "white",
  className,
  containerClassName
}: SectionProps) {
  const isDark = tone === "navy";

  return (
    <section id={id} className={cn("scroll-mt-24 py-20 sm:py-28", toneClasses[tone], className)}>
      <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", containerClassName)}>
        {(eyebrow || title || description) && (
          <FadeIn className="mb-12 max-w-3xl sm:mb-16">
            {eyebrow && (
              <p
                className={cn(
                  "mb-4 text-xs font-bold tracking-[0.28em]",
                  isDark ? "text-gold" : "text-gold"
                )}
              >
                {eyebrow}
              </p>
            )}
            {title && (
              <h2
                className={cn(
                  "font-serif text-3xl font-semibold leading-tight sm:text-5xl",
                  isDark ? "text-white" : "text-navy"
                )}
              >
                {title}
              </h2>
            )}
            {description && (
              <p
                className={cn(
                  "mt-5 text-base leading-8 sm:text-lg",
                  isDark ? "text-white/72" : "text-ink/72"
                )}
              >
                {description}
              </p>
            )}
          </FadeIn>
        )}
        {children}
      </div>
    </section>
  );
}
