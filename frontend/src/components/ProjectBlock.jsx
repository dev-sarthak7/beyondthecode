import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const chipCls =
    "rounded-full hairline border px-3 py-1 font-mono text-[0.65rem] text-muted-foreground whitespace-nowrap transition-colors duration-300 hover:border-accent hover:text-foreground";

function Arrow() {
    return <span className="text-accent font-mono" aria-hidden="true">→</span>;
}

function FlowDiagram({ kind }) {
    if (kind === "rag") {
        return (
            <div className="flex flex-wrap items-center gap-2.5">
                {["PDF upload", "AWS S3", "SQS queue", "Parse + chunk", "Gemini embeddings", "Chroma DB", "Vector search", "Grounded answer"].map(
                    (s, i, arr) => (
                        <span key={s} className="inline-flex items-center gap-2.5">
                            <span className={chipCls}>{s}</span>
                            {i < arr.length - 1 && <Arrow />}
                        </span>
                    )
                )}
            </div>
        );
    }
    if (kind === "auth") {
        return (
            <div className="flex flex-wrap items-center gap-2.5">
                {["Login", "bcrypt verify", "JWT signed", "Bearer header", "Auth middleware", "Protected route"].map(
                    (s, i, arr) => (
                        <span key={s} className="inline-flex items-center gap-2.5">
                            <span className={chipCls}>{s}</span>
                            {i < arr.length - 1 && <Arrow />}
                        </span>
                    )
                )}
            </div>
        );
    }
    return (
        <div className="flex flex-wrap items-center gap-2.5">
            {["News + tweets", "FinBERT + zero-shot", "Impact score", "A: Rebalance", "B: Stress test"].map(
                (s, i, arr) => (
                    <span key={s} className="inline-flex items-center gap-2.5">
                        <span className={chipCls}>{s}</span>
                        {i < arr.length - 1 && <Arrow />}
                    </span>
                )
            )}
        </div>
    );
}

function Accordion({ item, num, defaultOpen }) {
    const [open, setOpen] = useState(!!defaultOpen);
    return (
        <div className="hairline border-b">
            <button
                data-testid={`case-study-toggle-${num}-${item.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                onClick={() => setOpen(!open)}
                className="w-full flex items-center justify-between py-5 text-left group"
                aria-expanded={open}
            >
                <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-accent">{num}</span>
                    <span className="font-display font-semibold tracking-tight text-base sm:text-lg group-hover:text-accent transition-colors">
                        {item.label}
                    </span>
                </span>
                <span
                    className={`text-xl leading-none transition-transform duration-300 ${open ? "rotate-45 text-accent" : ""}`}
                    aria-hidden="true"
                >
                    +
                </span>
            </button>
            <div
                className="grid transition-[grid-template-rows] duration-500 ease-out"
                style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
            >
                <div className="overflow-hidden">
                    <p className="pb-6 text-sm sm:text-base text-muted-foreground leading-relaxed pr-4 sm:pr-10">
                        {item.body}
                    </p>
                </div>
            </div>
        </div>
    );
}

function ProjectBlock({ project, flip }) {
    return (
        <article
            data-testid={`project-${project.id}`}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 py-16 md:py-24 hairline border-t first:border-t-0"
        >
            <div className={`lg:col-span-4 ${flip ? "lg:order-2" : ""}`}>
                <div className="lg:sticky lg:top-32">
                    <p className="font-mono text-xs text-accent tracking-[0.2em] mb-4">
                        {project.index}
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                        {project.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">{project.kind}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                        {project.stack.map((s) => (
                            <span key={s} className={chipCls}>
                                {s}
                            </span>
                        ))}
                    </div>
                    <div className="mt-7 flex flex-wrap gap-4">
                        {project.liveUrl && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                data-testid={`project-${project.id}-live-link`}
                                className="group inline-flex items-center gap-2 font-semibold text-sm text-accent"
                            >
                                {project.liveLabel}
                                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                            </a>
                        )}
                        {project.links?.map((l) => (
                            <a
                                key={l.label}
                                href={l.url}
                                target="_blank"
                                rel="noreferrer"
                                data-testid={`project-${project.id}-${l.label.toLowerCase().replace(/\s/g, "-")}-link`}
                                className="group inline-flex items-center gap-2 font-semibold text-sm text-accent"
                            >
                                {l.label}
                                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                            </a>
                        ))}
                    </div>
                    {project.slug && (
                        <Link
                            to={`/work/${project.slug}`}
                            data-testid={`project-${project.id}-case-link`}
                            className="group mt-5 inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-muted-foreground hover:text-accent transition-colors"
                        >
                            Read the full case study
                            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                        </Link>
                    )}
                    {project.stats && (
                        <div className="mt-8 grid grid-cols-3 gap-3">
                            {project.stats.map((s) => (
                                <div key={s.label} className="rounded-2xl hairline border p-4">
                                    <p className="font-display text-xl sm:text-2xl font-bold text-accent">{s.value}</p>
                                    <p className="mt-1 text-[0.65rem] font-mono uppercase tracking-wider text-muted-foreground leading-tight">
                                        {s.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className={`lg:col-span-8 ${flip ? "lg:order-1" : ""}`}>
                {project.preview && (
                    <div
                        data-testid={`project-${project.id}-preview`}
                        className="group/img relative rounded-2xl overflow-hidden hairline border mb-8"
                    >
                        <div
                            className="absolute inset-0 pointer-events-none z-10"
                            style={{
                                background:
                                    "radial-gradient(90% 60% at 50% 0%, transparent 60%, rgb(var(--accent-raw) / 0.10) 130%)",
                            }}
                        />
                        <img
                            src={project.preview}
                            alt={`${project.name} — product preview`}
                            loading="lazy"
                            className="w-full object-cover aspect-[16/10] transition-transform duration-700 ease-out group-hover/img:scale-[1.025]"
                        />
                    </div>
                )}
                <p className="text-lg sm:text-2xl font-medium leading-snug max-w-2xl">
                    {project.summary}
                </p>
                <div
                    data-testid={`project-${project.id}-diagram`}
                    className="mt-8 rounded-2xl hairline border bg-card p-5 sm:p-7 relative overflow-hidden"
                >
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background:
                                "radial-gradient(60% 90% at 15% 0%, rgb(var(--accent-raw) / 0.08), transparent 70%)",
                        }}
                    />
                    <p className="relative font-mono text-[0.62rem] uppercase tracking-[0.25em] text-muted-foreground mb-4">
                        System flow
                    </p>
                    <div className="relative">
                        <FlowDiagram kind={project.diagram} />
                    </div>
                </div>

                <div className="mt-4">
                    {project.caseStudy.map((cs, i) => (
                        <Accordion
                            key={cs.label}
                            item={cs}
                            num={String(i + 1).padStart(2, "0")}
                            defaultOpen={i === 0}
                        />
                    ))}
                </div>
            </div>
        </article>
    );
}

export default ProjectBlock;
