"use client";

import Image from "next/image";
import { useState } from "react";
import { type DemoCategory, portfolio } from "@/content/site";
import { MaskText } from "../motion/MaskText";
import { Reveal } from "../motion/Reveal";
import { SectionLabel } from "../ui/SectionLabel";
import { TextLink } from "../ui/TextLink";
import { StairText } from "../ui/StairText";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
type Demo = (typeof portfolio.demos)[number];

const altText = (d: Demo) => portfolio.alt.replace("{name}", d.name).replace("{type}", d.type.toLowerCase());

/** Un card: captura (cu telefonul în colț, de la tabletă în sus), tipul, numele, descrierea, etichetele și linkul. */
function DemoCard({ demo }: { demo: Demo }) {
  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[16/10] overflow-hidden border border-ink/10 bg-sand">
        <Image
          src={`${base}${demo.desktop}`}
          alt={altText(demo)}
          width={1200}
          height={750}
          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 85vw"
          className="h-full w-full object-cover object-top transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
        <span className="absolute right-[5%] bottom-[-6%] hidden w-[19%] overflow-hidden rounded-[10px] border-[3px] border-ink bg-ink shadow-[0_12px_30px_-12px_rgb(20_20_20/0.45)] transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[6%] md:block">
          <Image src={`${base}${demo.mobile}`} alt={`${altText(demo)}, pe telefon`} width={480} height={1039} sizes="8vw" className="block h-auto w-full" />
        </span>
      </div>
      <div className="flex flex-1 flex-col pt-6">
        <p className="label text-stone">{demo.type}</p>
        <h3 className="mt-2 text-t1">{demo.name}</h3>
        <p className="mt-3 text-body text-stone">{demo.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Funcții">
          {demo.tags.map((t) => (
            <li key={t} className="rounded-full border border-ink/15 px-3 py-1 text-small leading-none">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-7">
          <TextLink href={demo.href} external arrow className="text-body font-medium">
            {portfolio.cta}
            <span className="sr-only">: {demo.name}</span>
          </TextLink>
        </div>
      </div>
    </article>
  );
}

/**
 * Portofoliu: site-urile demo din `portfolio.demos` (content/site.ts), cu filtre pe categorii.
 * Telefon: carusel cu swipe. Tabletă: 2 coloane. Desktop: 3 coloane.
 */
export function Portfolio() {
  const [filter, setFilter] = useState<DemoCategory | "all">("all");
  const list = filter === "all" ? portfolio.demos : portfolio.demos.filter((d) => d.category === filter);
  const chips: { id: DemoCategory | "all"; label: string }[] = [
    { id: "all", label: portfolio.allLabel },
    ...portfolio.categories,
  ];
  const { comingSoon } = portfolio;

  return (
    <section id="portofoliu" aria-labelledby="portofoliu-titlu" className="pt-[clamp(4rem,2.5rem+5vw,8rem)] pb-[clamp(4rem,2.5rem+5vw,8rem)]">
      <div className="wrap grid-page gap-y-8">
        <div className="col-span-full md:col-span-5 lg:col-span-7">
          <SectionLabel>{portfolio.label}</SectionLabel>
          <MaskText id="portofoliu-titlu" text={portfolio.title} className="mt-6 text-d2" />
        </div>
        <Reveal
          variant="fade"
          delay={0.2}
          className="col-span-full max-w-[30rem] md:col-span-4 md:col-start-3 lg:col-span-4 lg:col-start-9 lg:self-end"
        >
          <StairText text={portfolio.intro} className="text-body text-stone" />
        </Reveal>
      </div>

      <div className="wrap mt-12 lg:mt-16">
        <div role="group" aria-label={portfolio.filterLabel} className="-mx-[clamp(1.25rem,4.5vw,4.5rem)] flex gap-2 overflow-x-auto px-[clamp(1.25rem,4.5vw,4.5rem)] pb-2 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
          {chips.map((c) => {
            const on = filter === c.id;
            const n = c.id === "all" ? portfolio.demos.length : portfolio.demos.filter((d) => d.category === c.id).length;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(c.id)}
                className={`h-10 shrink-0 rounded-full border px-4 text-[0.9375rem] font-medium whitespace-nowrap transition-colors duration-500 ${
                  on ? "border-ink bg-ink text-paper" : "border-ink/15 bg-paper text-ink hover:border-ink/50"
                }`}
              >
                {c.label} <span className={on ? "text-paper/60" : "text-stone"}>{n}</span>
              </button>
            );
          })}
        </div>

        <ul
          key={filter}
          aria-live="polite"
          className="pf-in -mx-[clamp(1.25rem,4.5vw,4.5rem)] mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto border-t border-ink/80 px-[clamp(1.25rem,4.5vw,4.5rem)] pt-10 pb-4 md:mx-0 md:grid md:snap-none md:grid-cols-2 md:gap-x-8 md:gap-y-16 md:overflow-visible md:px-0 lg:grid-cols-3"
        >
          {list.map((d) => (
            <li key={d.id} className="w-[85%] shrink-0 snap-start md:w-auto">
              <DemoCard demo={d} />
            </li>
          ))}
        </ul>

        <div className="mt-16 grid-page gap-y-8 border border-ink/15 px-6 py-10 md:px-10 lg:mt-24 lg:px-16 lg:py-14">
          <div className="col-span-full md:col-span-4 lg:col-span-7">
            <MaskText as="h3" text={comingSoon.title} className="text-d3" />
          </div>
          <div className="col-span-full md:col-span-2 lg:col-span-4 lg:col-start-9 lg:self-end">
            <StairText text={comingSoon.text} className="text-body text-stone" />
            <TextLink href="/audit-gratuit" arrow className="mt-6 text-body font-medium">
              {comingSoon.cta}
            </TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
