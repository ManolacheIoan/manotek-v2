"use client";

import { m } from "framer-motion";
import { itServices } from "@/content/site";
import { useReducedMotionPref } from "@/lib/hooks";
import { MaskText } from "../motion/MaskText";
import { Reveal } from "../motion/Reveal";
import { SectionLabel } from "../ui/SectionLabel";
import { StairText } from "../ui/StairText";
import { PlanColumn } from "./Pricing";

/**
 * Servicii IT pentru firme: aceleași carduri ca la Pachete (prețuri din `prices.it`, content/site.ts).
 * `data-scroll-pace`: butonul „Derulează” trece prin carduri mai încet, ca la Pachete.
 */
export function ItServices() {
  const reduce = useReducedMotionPref();
  return (
    <section id="servicii-it" aria-labelledby="servicii-it-titlu" className="bg-paper pt-[clamp(4rem,2.5rem+5vw,8rem)] pb-8 lg:pb-10">
      <div className="wrap grid-page gap-y-10">
        <div className="col-span-full md:col-span-6 lg:col-span-7">
          <SectionLabel>{itServices.label}</SectionLabel>
          <MaskText id="servicii-it-titlu" text={itServices.title} className="mt-6 text-d2" />
        </div>
        <Reveal variant="fade" delay={0.15} className="col-span-full max-w-[30rem] md:col-span-5 lg:col-span-4 lg:col-start-9 lg:self-end">
          <StairText text={itServices.intro} className="text-body text-stone" />
        </Reveal>
      </div>

      <div className="wrap mt-[clamp(4rem,2.5rem+5vw,8rem)]">
        <m.div
          data-scroll-pace="0.3"
          initial="hide"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          className="grid border-t border-ink/80 lg:grid-cols-3"
        >
          {itServices.plans.map((p, i) => (
            <PlanColumn key={p.id} plan={p} index={i} reduce={reduce} badgeRow={false} />
          ))}
        </m.div>
        <div className="mt-4 space-y-1 border-t border-ink/10 pt-8 text-body lg:pt-10">
          {itServices.notes.map((n) => (
            <p key={n}>{n}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
