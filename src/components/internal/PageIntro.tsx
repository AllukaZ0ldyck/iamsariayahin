import type { ReactNode } from "react";
import { FadeIn } from "@/components/FadeIn";
import { SectionIndex } from "@/components/SectionIndex";

export function PageIntro({
  index,
  label,
  title,
  kicker,
  children,
}: {
  index?: string;
  label: string;
  title: string;
  kicker?: string;
  children: ReactNode;
}) {
  return (
    <FadeIn>
      <div className="section-masthead">
        {index ? <SectionIndex index={index} label={label} /> : (
          <p className="section-index">{label}</p>
        )}
        {kicker ? (
          <p className="mt-2 font-mono-metric text-[11px] tracking-[0.14em] text-muted uppercase">
            {kicker}
          </p>
        ) : null}
        <h1 className="mt-2 text-4xl text-ink sm:text-5xl">{title}</h1>
        <div className="mt-4 max-w-3xl text-base leading-relaxed text-coconut">
          {children}
        </div>
      </div>
    </FadeIn>
  );
}
