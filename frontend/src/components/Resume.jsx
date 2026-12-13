import { ExternalLink, FileDown, FileText } from "lucide-react";
import { toast } from "sonner";
import { SectionHead, FadeUp } from "./Reveal";
import Logo from "./Logo";
import { PROFILE, RESUME, METRICS } from "../data/content";

// Google Drive share link → direct download link
function driveDownloadUrl(url) {
    const fileMatch = url.match(/\/file\/d\/([^/]+)/);
    if (fileMatch) return `https://drive.google.com/uc?export=download&id=${fileMatch[1]}`;
    const idMatch = url.match(/[?&]id=([^&]+)/);
    if (idMatch) return `https://drive.google.com/uc?export=download&id=${idMatch[1]}`;
    return url;
}

function requireLink(action) {
    if (!RESUME.driveUrl) {
        toast.info("Resume link isn't connected yet — it's one paste away.");
        return false;
    }
    return action();
}

export default function Resume() {
    const view = () =>
        requireLink(() => window.open(RESUME.driveUrl, "_blank", "noopener"));
    const download = () =>
        requireLink(() => window.open(driveDownloadUrl(RESUME.driveUrl), "_blank", "noopener"));

    return (
        <section id="resume" data-testid="resume-section" className="py-24 md:py-36 hairline border-t">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-5">
                    <SectionHead
                        eyebrow="Resume"
                        title={
                            <>
                                The one-page{" "}
                                <em className="font-serif italic font-medium text-accent">version</em> of
                                me.
                            </>
                        }
                    />
                    <FadeUp delay={0.1}>
                        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md">
                            Everything above, distilled for a recruiter's Tuesday afternoon. Always
                            the latest version — it lives in one Drive file, so what you see is
                            never stale.
                        </p>
                    </FadeUp>
                    <FadeUp delay={0.15}>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <button
                                data-testid="resume-view-btn"
                                onClick={view}
                                className="group inline-flex items-center gap-3 rounded-full bg-primary text-primary-foreground px-7 py-3.5 font-semibold text-sm transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-accent/25 active:scale-[0.98]"
                            >
                                <ExternalLink size={15} />
                                View resume
                            </button>
                            <button
                                data-testid="resume-download-btn"
                                onClick={download}
                                className="inline-flex items-center gap-3 rounded-full hairline border px-7 py-3.5 font-semibold text-sm hover:bg-accent hover:border-accent transition-all duration-300"
                            >
                                <FileDown size={15} />
                                Download PDF
                            </button>
                        </div>
                        <p className="mt-4 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
                            {RESUME.note}
                        </p>
                    </FadeUp>
                </div>

                <FadeUp delay={0.1} className="lg:col-span-6 lg:col-start-7">
                    <div
                        data-testid="resume-preview-card"
                        className="group relative rounded-3xl hairline border bg-card p-6 sm:p-8 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/10 dark:hover:shadow-black/40"
                    >
                        <div
                            className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                            style={{
                                background:
                                    "radial-gradient(70% 90% at 15% 0%, rgb(var(--accent-raw) / 0.09), transparent 70%)",
                            }}
                        />
                        <div className="relative flex items-center gap-4 pb-5 hairline border-b">
                            <span className="h-11 w-11 rounded-xl bg-background hairline border flex items-center justify-center text-accent">
                                <FileText size={18} />
                            </span>
                            <div className="min-w-0">
                                <p className="font-display font-bold tracking-tight truncate">
                                    {PROFILE.name} — Resume
                                </p>
                                <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
                                    PDF · Google Drive
                                </p>
                            </div>
                            <Logo className="h-7 w-7 ml-auto opacity-70" />
                        </div>

                        <div className="relative pt-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {[
                                { k: "Base", v: "VIT · '27" },
                                { k: "Focus", v: "Full-stack + AI" },
                                { k: "LeetCode rating", v: "1510" },
                                { k: "Codeforces", v: "1220" },
                            ].map((row) => (
                                <div key={row.k}>
                                    <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-muted-foreground">
                                        {row.k}
                                    </p>
                                    <p className="mt-1.5 font-display font-bold tracking-tight text-sm sm:text-base">
                                        {row.v}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <p className="relative mt-6 text-xs text-muted-foreground leading-relaxed">
                            Open either button to read the full document — projects, ratings and
                            links are the same as on this page.
                        </p>
                    </div>
                </FadeUp>
            </div>
        </section>
    );
}
