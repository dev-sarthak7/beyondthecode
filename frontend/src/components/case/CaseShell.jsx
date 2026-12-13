import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Nav from "../Nav";
import Contact from "../Contact";
import { FadeUp } from "../Reveal";

export function CaseSection({ num, title, children }) {
    return (
        <section className="py-14 md:py-20 hairline border-t first:border-t-0">
            <FadeUp>
                <p className="font-mono text-xs text-accent tracking-[0.2em] mb-3">{num}</p>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-8 max-w-3xl">
                    {title}
                </h2>
            </FadeUp>
            {children}
        </section>
    );
}

export function StackGrid({ items }) {
    return (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((s, i) => (
                <FadeUp key={s.name} delay={i * 0.05}>
                    <div className="rounded-2xl hairline border bg-card p-5 h-full hover:border-accent transition-colors duration-300">
                        <p className="font-display font-bold tracking-tight text-sm">{s.name}</p>
                        <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{s.role}</p>
                    </div>
                </FadeUp>
            ))}
        </div>
    );
}

export default function CaseShell({ project, children, next }) {
    const navigate = useNavigate();

    const back = () => {
        navigate("/");
        setTimeout(() => {
            if (window.__lenis) window.__lenis.scrollTo("#work", { offset: -72, duration: 1.2 });
            else document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
        }, 350);
    };

    return (
        <div className="grain relative" data-testid={`case-page-${project.slug}`}>
            <Nav />
            <main className="pt-28 sm:pt-36">
                <div className="max-w-7xl mx-auto px-5 sm:px-8">
                    <button
                        data-testid="case-back-btn"
                        onClick={back}
                        className="group inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-muted-foreground hover:text-accent transition-colors"
                    >
                        <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1" />
                        All work
                    </button>

                    <FadeUp className="mt-8">
                        <p className="eyebrow mb-4">{project.kind}</p>
                        <h1 className="font-display font-extrabold tracking-tightest leading-[0.95] text-[clamp(2.8rem,7vw,5.5rem)]">
                            {project.name}
                        </h1>
                        <p className="mt-6 max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
                            {project.summary}
                        </p>
                        <div className="mt-6 flex flex-wrap gap-4">
                            {project.liveUrl && (
                                <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    data-testid="case-live-link"
                                    className="group inline-flex items-center gap-2 font-semibold text-sm text-accent"
                                >
                                    {project.liveLabel}
                                    <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                </a>
                            )}
                            {project.links?.map((l) => (
                                <a
                                    key={l.label}
                                    href={l.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group inline-flex items-center gap-2 font-semibold text-sm text-accent"
                                >
                                    {l.label}
                                    <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                </a>
                            ))}
                        </div>
                    </FadeUp>

                    {project.preview && (
                        <FadeUp delay={0.1} className="mt-10">
                            <div className="relative rounded-3xl overflow-hidden hairline border">
                                <div
                                    className="absolute inset-0 pointer-events-none z-10"
                                    style={{
                                        background:
                                            "radial-gradient(100% 70% at 50% 0%, transparent 55%, rgb(var(--accent-raw) / 0.12) 135%)",
                                    }}
                                />
                                <img
                                    src={project.preview}
                                    alt={`${project.name} — product preview`}
                                    className="w-full object-cover"
                                />
                            </div>
                        </FadeUp>
                    )}

                    <div className="mt-16 md:mt-20">{children}</div>

                    {next && (
                        <FadeUp className="mt-8 mb-24">
                            <button
                                data-testid="case-next-btn"
                                onClick={() => navigate(`/work/${next.slug}`)}
                                className="group w-full text-left rounded-3xl hairline border bg-card p-7 sm:p-10 hover:border-accent transition-all duration-500 hover:-translate-y-1"
                            >
                                <p className="font-mono text-[0.62rem] uppercase tracking-[0.25em] text-muted-foreground">
                                    Next case study
                                </p>
                                <p className="mt-3 font-display text-2xl sm:text-4xl font-bold tracking-tight group-hover:text-accent transition-colors">
                                    {next.name} →
                                </p>
                                <p className="mt-2 text-sm text-muted-foreground">{next.kind}</p>
                            </button>
                        </FadeUp>
                    )}
                </div>
            </main>
            <Contact />
        </div>
    );
}
