import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Mic } from "lucide-react";
import { SectionHead, FadeUp, easeOutExpo } from "./Reveal";
import { VOICE_STEPS, VOICE_PROMPTS } from "../data/content";

function DictationDemo() {
    const [active, setActive] = useState(null);
    const [typed, setTyped] = useState("");
    const [lineCount, setLineCount] = useState(0);
    const timers = useRef([]);

    const clearTimers = () => {
        timers.current.forEach(clearInterval);
        timers.current.forEach(clearTimeout);
        timers.current = [];
    };

    useEffect(() => clearTimers, []);

    const run = (idx) => {
        clearTimers();
        setActive(idx);
        setTyped("");
        setLineCount(0);
        const text = VOICE_PROMPTS[idx].chip;
        let i = 0;
        const typer = setInterval(() => {
            i += 2;
            setTyped(text.slice(0, i));
            if (i >= text.length) {
                clearInterval(typer);
                VOICE_PROMPTS[idx].lines.forEach((_, li) => {
                    timers.current.push(
                        setTimeout(() => setLineCount(li + 1), 350 * (li + 1))
                    );
                });
            }
        }, 28);
        timers.current.push(typer);
    };

    return (
        <div className="rounded-3xl hairline border bg-card p-5 sm:p-8 relative overflow-hidden">
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(70% 100% at 20% 0%, rgb(var(--accent-raw) / 0.09), transparent 70%)",
                }}
            />
            <div className="relative">
                <div className="flex flex-wrap gap-2.5 mb-6">
                    {VOICE_PROMPTS.map((p, i) => (
                        <button
                            key={i}
                            data-testid={`voice-prompt-chip-${i}`}
                            onClick={() => run(i)}
                            className={`rounded-full hairline border px-4 py-2 text-xs font-mono transition-all duration-300 hover:-translate-y-0.5 ${
                                active === i ? "border-accent text-accent bg-accent/5" : "text-muted-foreground"
                            }`}
                        >
                            Prompt {String(i + 1).padStart(2, "0")}
                        </button>
                    ))}
                </div>

                <div
                    data-testid="voice-dictation-bar"
                    className="rounded-2xl hairline border bg-background px-5 py-4 min-h-[64px] flex items-center gap-4"
                >
                    <Mic size={16} className="text-accent shrink-0" aria-hidden="true" />
                    <div className="flex items-end gap-[3px] h-6 shrink-0" aria-hidden="true">
                        {[10, 18, 24, 14, 20, 12].map((h, i) => (
                            <motion.span
                                key={i}
                                className="w-[3px] rounded-full bg-accent"
                                animate={
                                    active !== null
                                        ? { height: [h * 0.4, h, h * 0.55, h * 0.9, h * 0.4] }
                                        : { height: h * 0.4 }
                                }
                                transition={
                                    active !== null
                                        ? { repeat: Infinity, duration: 0.9, delay: i * 0.08 }
                                        : { duration: 0.4 }
                                }
                                style={{ height: h * 0.4 }}
                            />
                        ))}
                    </div>
                    <p className="font-mono text-xs sm:text-sm leading-relaxed min-w-0">
                        {typed || (
                            <span className="text-muted-foreground">
                                Pick a prompt above — hear how the idea becomes an instruction.
                            </span>
                        )}
                        {typed && typed.length < VOICE_PROMPTS[active ?? 0].chip.length && (
                            <span className="text-accent animate-pulse">▌</span>
                        )}
                    </p>
                </div>

                {active !== null && lineCount > 0 && (
                    <div className="mt-5 rounded-2xl hairline border bg-background p-5">
                        <p className="font-mono text-[0.62rem] uppercase tracking-[0.25em] text-muted-foreground mb-3">
                            Implementation
                        </p>
                        <pre className="font-mono text-[0.7rem] sm:text-xs leading-relaxed overflow-x-auto">
                            {VOICE_PROMPTS[active].lines.slice(0, lineCount).map((l, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.35 }}
                                >
                                    <span className="text-accent mr-3 select-none">{String(i + 1).padStart(2, "0")}</span>
                                    {l}
                                </motion.div>
                            ))}
                        </pre>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function VoiceSection() {
    return (
        <section id="voice" data-testid="voice-section" className="py-24 md:py-36 hairline border-t">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <SectionHead
                    eyebrow="Built with voice · Wispr Flow × Emergent"
                    title={
                        <>
                            An idea spoken into{" "}
                            <em className="font-serif italic font-medium text-accent">existence</em>.
                        </>
                    }
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
                    <FadeUp className="lg:col-span-5">
                        <p className="text-lg sm:text-xl leading-relaxed">
                            This portfolio wasn't typed. It was{" "}
                            <em className="font-serif italic text-accent">spoken</em>.
                        </p>
                        <p className="mt-5 text-sm sm:text-base text-muted-foreground leading-relaxed">
                            I use Wispr Flow to capture ideas the moment they form — describing an
                            interface in plain words instead of writing a ticket, spelling out
                            technical requirements the way I'd explain them to a friend, and
                            iterating on this very page with Emergent by saying what felt off and
                            watching it change. No context switching, no lost fragments — the
                            distance between thinking it and building it is one sentence.
                        </p>
                    </FadeUp>

                    <FadeUp delay={0.1} className="lg:col-span-7">
                        <DictationDemo />
                    </FadeUp>
                </div>

                <div className="mt-20 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                    {VOICE_STEPS.map((s, i) => (
                        <motion.div
                            key={s.step}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.7, delay: i * 0.08, ease: easeOutExpo }}
                            data-testid={`voice-step-${s.step.toLowerCase()}`}
                            className="rounded-2xl hairline border p-5 hover:border-accent transition-colors duration-300"
                        >
                            <p className="font-mono text-[0.6rem] text-accent tracking-[0.2em]">
                                {String(i + 1).padStart(2, "0")}
                            </p>
                            <p className="mt-2 font-display font-bold tracking-tight">{s.step}</p>
                            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
                        </motion.div>
                    ))}
                </div>

                <FadeUp className="mt-14">
                    <div className="rounded-2xl hairline border bg-card p-6 sm:p-8">
                        <p className="font-mono text-[0.62rem] uppercase tracking-[0.25em] text-muted-foreground">
                            This page itself
                        </p>
                        <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
                            Every section you just scrolled — the hero reveal, the case studies, the
                            theme system — started as a spoken sentence and ended as shipped code.
                            The next idea is one sentence away.
                        </p>
                    </div>
                </FadeUp>
            </div>
        </section>
    );
}
