import { motion } from "framer-motion";
import { SectionHead, FadeUp, easeOutExpo } from "./Reveal";
import { JOURNEY_PHASES, METRICS, CERTIFICATIONS } from "../data/content";

export default function Journey() {
    return (
        <section id="journey" data-testid="journey-section" className="py-24 md:py-36 hairline border-t">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <SectionHead
                    eyebrow="Journey"
                    title={
                        <>
                            Slow burn,{" "}
                            <em className="font-serif italic font-medium text-accent">steady stack</em>.
                        </>
                    }
                />

                <div className="grid sm:grid-cols-3 gap-4 mb-16 md:mb-24">
                    {METRICS.map((m, i) => (
                        <FadeUp key={m.label} delay={i * 0.08}>
                            <a
                                href={m.href}
                                target="_blank"
                                rel="noreferrer"
                                data-testid={`metric-${m.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                                className="block rounded-2xl hairline border bg-card p-6 sm:p-8 hover:-translate-y-1 hover:border-accent transition-all duration-300 group"
                            >
                                <p className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-accent">
                                    {m.value}
                                </p>
                                <p className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground group-hover:text-foreground transition-colors">
                                    {m.label} ↗
                                </p>
                            </a>
                        </FadeUp>
                    ))}
                    <FadeUp delay={0.2}>
                        <p className="sm:col-span-3 mt-1 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
                            Live ratings — click any card to open the profile
                        </p>
                    </FadeUp>
                </div>

                <FadeUp className="mt-20 md:mt-28">
                    <p className="eyebrow mb-6">Certifications</p>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {CERTIFICATIONS.map((c, i) => (
                            <a
                                key={c.name}
                                href={c.url}
                                target="_blank"
                                rel="noreferrer"
                                data-testid={`certification-${i}`}
                                className="group flex items-start gap-4 rounded-2xl hairline border bg-card p-5 sm:p-6 hover:-translate-y-1 hover:border-accent transition-all duration-300"
                            >
                                <span className="h-16 w-32 shrink-0 rounded-xl bg-white/[0.06] hairline border flex items-center justify-center p-2.5">
                                    <img
                                        src={c.image}
                                        alt={`${c.name} badge`}
                                        loading="lazy"
                                        className="max-h-full max-w-full object-contain"
                                    />
                                </span>
                                <span>
                                    <span className="block font-display font-bold tracking-tight text-sm sm:text-base leading-snug group-hover:text-accent transition-colors">
                                        {c.name}
                                    </span>
                                    <span className="mt-1.5 block font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
                                        {c.issuer} · Verify badge ↗
                                    </span>
                                </span>
                            </a>
                        ))}
                    </div>
                </FadeUp>

                <FadeUp>
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.25em] text-muted-foreground mb-6">
                        The path so far — every phase shipped something real
                    </p>
                </FadeUp>
                <div>
                    {JOURNEY_PHASES.map((phase, i) => {
                        const num = String(i + 1).padStart(2, "0");
                        const even = i % 2 === 0;
                        return (
                            <div
                                key={phase.phase}
                                data-testid={`journey-phase-${num}`}
                                className="group relative grid sm:grid-cols-2 sm:gap-14 lg:gap-20 py-10 sm:py-14 hairline border-t first:border-t-0"
                            >
                                <motion.span
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true, amount: 0.6 }}
                                    transition={{ duration: 0.5, ease: easeOutExpo }}
                                    className="sm:hidden absolute left-0 top-[27px] h-[13px] w-[13px] rounded-full bg-background border-2 border-accent"
                                    aria-hidden="true"
                                />
                                <div
                                    className={`hidden sm:flex flex-col justify-center select-none ${
                                        even ? "sm:order-2" : "sm:order-1"
                                    }`}
                                    aria-hidden="true"
                                >
                                    <span className="ghost-num font-display font-extrabold tracking-tightest leading-none text-[clamp(5rem,9vw,8.5rem)]">
                                        {num}
                                    </span>
                                    <p className="mt-3 font-mono text-[0.62rem] uppercase tracking-[0.3em] text-muted-foreground">
                                        {phase.phase} · {phase.tags[0]}
                                    </p>
                                </div>
                                <FadeUp
                                    delay={0.08}
                                    className={`pl-7 sm:pl-0 ${even ? "sm:order-1" : "sm:order-2"}`}
                                >
                                    <p className="sm:hidden font-mono text-[0.62rem] uppercase tracking-[0.25em] text-accent mb-2">
                                        {phase.phase}
                                    </p>
                                    <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight group-hover:text-accent transition-colors duration-300">
                                        {phase.title}
                                    </h3>
                                    <p className="mt-3 max-w-xl text-sm sm:text-base text-muted-foreground leading-relaxed">
                                        {phase.body}
                                    </p>
                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {phase.tags.map((t) => (
                                            <span
                                                key={t}
                                                className="rounded-full hairline border px-3 py-1 font-mono text-[0.62rem] text-muted-foreground hover:border-accent hover:text-foreground transition-colors duration-300"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </FadeUp>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
