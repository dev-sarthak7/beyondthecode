import { FadeUp, SectionHead } from "./Reveal";
import { ABOUT_PARAGRAPHS, PROFILE } from "../data/content";

export default function About() {
    return (
        <section id="about" data-testid="about-section" className="py-24 md:py-36">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-4">
                    <div className="lg:sticky lg:top-32">
                        <SectionHead
                            eyebrow="About"
                            title={
                                <>
                                    A student who{" "}
                                    <em className="font-serif italic font-medium text-accent">ships</em>,
                                    not just studies.
                                </>
                            }
                        />
                        <FadeUp delay={0.1}>
                            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground leading-loose">
                                {PROFILE.education}
                            </p>
                        </FadeUp>
                    </div>
                </div>
                <div className="lg:col-span-7 lg:col-start-6 space-y-7">
                    {ABOUT_PARAGRAPHS.map((p, i) => (
                        <FadeUp key={i} delay={i * 0.08}>
                            <p className={`leading-relaxed ${i === 0 ? "text-lg sm:text-xl text-foreground" : "text-base sm:text-lg text-muted-foreground"}`}>
                                {p}
                            </p>
                        </FadeUp>
                    ))}
                </div>
            </div>
        </section>
    );
}
