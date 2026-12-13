import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STAGES = [
    {
        k: "01",
        t: "Financial news + tweets",
        d: "The engine ingests financial news and stock tweets. 4,745 signals across 16 stocks, from a public stock-tweets dataset.",
    },
    {
        k: "02",
        t: "FinBERT sentiment",
        d: "Each piece of text is scored for financial sentiment with FinBERT — a transformer tuned for the language of markets, not general text.",
    },
    {
        k: "03",
        t: "Zero-shot event classification",
        d: "Keyword rules plus zero-shot classification label the event type — no retraining needed to recognize a new category of headline.",
    },
    {
        k: "04",
        t: "Impact score",
        d: "Sentiment and event classification combine into a single impact score per signal — the number everything downstream reacts to.",
    },
    {
        k: "05",
        t: "Module A · Tactical Index Rebalancer",
        d: "Adjusts index weights based on sentiment, with weight caps and floors so the rebalance stays sane. Includes a weights-over-time chart and a backtest against an equal-weight benchmark, with a significance check.",
    },
    {
        k: "06",
        t: "Module B · Portfolio Stress Test",
        d: "Applies event-driven shocks, scaled by impact score, to a synthetic 60-position portfolio of loans, bonds, equities, swaps and FX forwards. Loans are stressed through expected credit loss.",
    },
];

function ImpactSlider() {
    const [impact, setImpact] = useState(4);
    const triggered = impact >= 7;

    return (
        <div data-testid="impact-simulator" className="rounded-3xl hairline border bg-card p-6 sm:p-8 relative overflow-hidden mt-6">
            <div
                className="absolute inset-0 pointer-events-none transition-opacity duration-700"
                style={{
                    background: triggered
                        ? "radial-gradient(70% 100% at 80% 0%, rgb(var(--accent-raw) / 0.18), transparent 70%)"
                        : "radial-gradient(70% 100% at 80% 0%, rgb(var(--accent-raw) / 0.05), transparent 70%)",
                }}
            />
            <div className="relative">
                <div className="flex items-baseline justify-between gap-4 mb-4">
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.25em] text-muted-foreground">
                        Interactive · drag the impact score
                    </p>
                    <p
                        data-testid="impact-value"
                        className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight transition-colors duration-300 ${
                            triggered ? "text-accent" : ""
                        }`}
                    >
                        {impact}
                    </p>
                </div>
                <input
                    data-testid="impact-slider"
                    type="range"
                    min="0"
                    max="10"
                    value={impact}
                    onChange={(e) => setImpact(Number(e.target.value))}
                    className="w-full accent-[rgb(var(--accent-raw))]"
                    aria-label="Impact score"
                />
                <div className="flex justify-between font-mono text-[0.55rem] text-muted-foreground mt-1.5 mb-5">
                    <span>0 · calm</span>
                    <span className="text-accent">7 · stress threshold</span>
                    <span>10 · loud</span>
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={triggered ? "stress" : "calm"}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.3 }}
                        data-testid="impact-state"
                        className={`rounded-2xl hairline border p-5 ${
                            triggered ? "border-accent/50 bg-accent/5" : "bg-background"
                        }`}
                    >
                        <p className={`font-display font-bold tracking-tight ${triggered ? "text-accent" : ""}`}>
                            {triggered ? "Stress run triggered" : "Monitoring — no stress run"}
                        </p>
                        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                            {triggered
                                ? "Impact reached 7 or higher, so Module B fires: event-driven shocks, scaled by the impact score, hit the synthetic 60-position portfolio — loans stressed through expected credit loss."
                                : "Below the threshold, Module B stays idle. Module A keeps adjusting index weights from sentiment — with caps and floors applied — and the backtest keeps score against the equal-weight benchmark."}
                        </p>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}

export default function ImpactDiagram() {
    const [active, setActive] = useState(0);

    return (
        <div data-testid="impact-diagram" className="rounded-3xl hairline border bg-card p-5 sm:p-8 relative overflow-hidden">
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(70% 100% at 15% 0%, rgb(var(--accent-raw) / 0.08), transparent 70%)",
                }}
            />
            <p className="relative font-mono text-[0.62rem] uppercase tracking-[0.25em] text-muted-foreground mb-6">
                Interactive · click any stage
            </p>
            <div className="relative flex flex-wrap gap-2">
                {STAGES.map((s, i) => (
                    <button
                        key={s.k}
                        data-testid={`impact-stage-${s.k}`}
                        onClick={() => setActive(i)}
                        className={`rounded-full hairline border px-3.5 py-2 font-mono text-[0.65rem] transition-all duration-300 ${
                            active === i
                                ? "border-accent text-accent bg-accent/10 scale-105"
                                : "text-muted-foreground hover:border-accent/50 hover:text-foreground"
                        }`}
                    >
                        {s.k} · {s.t}
                    </button>
                ))}
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35 }}
                    data-testid="impact-stage-detail"
                    className="relative mt-7 rounded-2xl hairline border bg-background p-5 sm:p-6"
                >
                    <p className="font-mono text-xs text-accent mb-2">{STAGES[active].k}</p>
                    <p className="font-display font-bold tracking-tight text-lg sm:text-xl">
                        {STAGES[active].t}
                    </p>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                        {STAGES[active].d}
                    </p>
                </motion.div>
            </AnimatePresence>

            <ImpactSlider />
        </div>
    );
}
