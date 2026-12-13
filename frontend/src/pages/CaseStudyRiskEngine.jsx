import CaseShell, { CaseSection, StackGrid } from "../components/case/CaseShell";
import ImpactDiagram from "../components/case/ImpactDiagram";
import { PROJECTS } from "../data/content";

const STACK = [
    { name: "Python", role: "The whole engine — signals, scoring, and both downstream modules." },
    { name: "FinBERT", role: "Financial sentiment scoring — a transformer that speaks market." },
    { name: "Transformers (zero-shot)", role: "Event classification without retraining for new categories." },
    { name: "Pandas", role: "Signal processing across 4,745 rows and 16 stocks." },
    { name: "FastAPI", role: "Serves the engine — signals in, module outputs out." },
    { name: "Streamlit", role: "The judge-facing dashboard for both modules and the blotter." },
];

const DECISIONS = [
    {
        t: "Combine two classifiers, not one",
        d: "FinBERT alone knows the tone, not the event. Keyword rules plus zero-shot classification capture what happened, sentiment captures how hard it hit — the impact score needs both to mean anything.",
    },
    {
        t: "Weight caps and floors on the rebalancer",
        d: "Sentiment-driven rebalancing without limits would happily concentrate the index into whatever the tweets loved. Caps and floors keep Module A tactical, not reckless.",
    },
    {
        t: "A backtest with a significance check",
        d: "A weights-over-time chart that looks nice proves nothing. Backtesting against an equal-weight benchmark with a significance check turns 'it seems to work' into a claim that can be defended to a judge.",
    },
    {
        t: "Scale shocks by impact score",
        d: "Module B doesn't apply flat shocks — every stress is scaled by the signal's impact, and a stress run only triggers at 7 or higher. The portfolio gets stressed exactly when the world gets loud.",
    },
];

export default function CaseStudyRiskEngine() {
    const project = PROJECTS.find((p) => p.id === "risk-engine");
    const next = PROJECTS.find((p) => p.id === "documind");

    return (
        <CaseShell project={project} next={next}>
            <CaseSection num="01" title="The problem">
                <div className="max-w-3xl space-y-5 text-sm sm:text-base text-muted-foreground leading-relaxed">
                    <p>
                        Financial text is everywhere — headlines, tweets, filings — but raw text
                        isn't a signal. Built solo for the S&P Global & Crisil Campus Hackathon
                        2026, this engine turns financial news and tweets into trading signals,
                        then uses those signals to do two real things: rebalance a stock index and
                        stress-test a portfolio.
                    </p>
                    <p>
                        The pipeline processed 4,745 signals across 16 stocks from a public
                        stock-tweets dataset — and every downstream number traces back to those
                        signals.
                    </p>
                </div>
            </CaseSection>

            <CaseSection num="02" title="The engine, signal by signal">
                <ImpactDiagram />
            </CaseSection>

            <CaseSection num="03" title="The stack and what each piece does">
                <StackGrid items={STACK} />
            </CaseSection>

            <CaseSection num="04" title="Delivery — FastAPI behind a Streamlit dashboard">
                <div className="max-w-3xl space-y-5 text-sm sm:text-base text-muted-foreground leading-relaxed">
                    <p>
                        The engine is served through FastAPI, with a Streamlit dashboard organised
                        into tabs for Module A, Module B, a signal blotter and the model taxonomy —
                        so a judge could move from raw signal to stressed portfolio without ever
                        touching the code.
                    </p>
                    <p>
                        Module A ships a weights-over-time chart and a backtest against an
                        equal-weight benchmark with a significance check. Module B stress-tests a
                        synthetic 60-position portfolio spanning loans, bonds, equities, swaps and
                        FX forwards, with loans stressed through expected credit loss.
                    </p>
                </div>
            </CaseSection>

            <CaseSection num="05" title="Engineering decisions">
                <div className="grid md:grid-cols-2 gap-4">
                    {DECISIONS.map((d, i) => (
                        <div
                            key={d.t}
                            data-testid={`risk-decision-${i}`}
                            className="rounded-2xl hairline border bg-card p-6 hover:border-accent transition-colors duration-300"
                        >
                            <p className="font-display font-bold tracking-tight">{d.t}</p>
                            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{d.d}</p>
                        </div>
                    ))}
                </div>
            </CaseSection>

            <CaseSection num="06" title="What it taught me">
                <div className="max-w-3xl space-y-5 text-sm sm:text-base text-muted-foreground leading-relaxed">
                    <p>
                        Solo means every decision is yours — from classifier choice to the slider a
                        judge drags. The lesson that stuck: in a domain like finance, restraint is
                        an engineering feature. Caps, floors, thresholds and significance checks
                        are what separate a model from a product.
                    </p>
                </div>
            </CaseSection>
        </CaseShell>
    );
}
