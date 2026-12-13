import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Github, Linkedin } from "lucide-react";
import WaveCanvas from "./WaveCanvas";
import XIcon from "./XIcon";
import { PROFILE } from "../data/content";
import { easeOutExpo } from "./Reveal";
import { scrollToSection } from "../lib/smooth";
import { useTheme } from "../lib/theme";

function MaskedLine({ children, delay }) {
    return (
        <span className="mask-line">
            <motion.span
                className="block will-change-transform"
                initial={{ y: "112%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay, ease: easeOutExpo }}
            >
                {children}
            </motion.span>
        </span>
    );
}

export default function Hero() {
    const { theme } = useTheme();
    const { scrollY } = useScroll();
    const bgY = useTransform(scrollY, [0, 800], [0, 140]);

    return (
        <section id="top" data-testid="hero-section" className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden">
            <motion.div style={{ y: bgY }} className="absolute inset-[-10%]">
                <WaveCanvas dark={theme === "dark"} />
            </motion.div>
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(120% 90% at 50% 10%, transparent 40%, hsl(var(--background)) 100%)",
                }}
            />

            <div className="relative max-w-7xl mx-auto px-5 sm:px-8 w-full pt-28 pb-20">
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.15 }}
                    className="inline-flex items-center gap-2.5 rounded-full hairline border px-4 py-2 mb-8 sm:mb-10"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full rounded-full bg-accent animate-pulseDot" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                    </span>
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground">
                        {PROFILE.availability}
                    </span>
                </motion.div>

                <h1 className="font-display font-extrabold tracking-tightest leading-[0.95] text-[clamp(3.4rem,11vw,9rem)]">
                    <MaskedLine delay={0.25}>Beyond</MaskedLine>
                    <MaskedLine delay={0.38}>
                        <span>
                            the{" "}
                            <em className="font-serif italic font-medium text-accent">Code.</em>
                        </span>
                    </MaskedLine>
                </h1>

                <div className="mt-10 sm:mt-14 grid lg:grid-cols-12 gap-10 items-end">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.6, ease: easeOutExpo }}
                        className="lg:col-span-7"
                    >
                        <p className="text-lg sm:text-2xl font-medium leading-snug max-w-xl" data-testid="hero-tagline">
                            {PROFILE.tagline}
                        </p>
                        <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl" data-testid="hero-intro">
                            {PROFILE.intro}
                        </p>

                        <div className="mt-8 flex flex-wrap items-center gap-4">
                            <button
                                data-testid="explore-work-btn"
                                onClick={() => scrollToSection("#work")}
                                className="group relative inline-flex items-center gap-3 rounded-full bg-primary text-primary-foreground px-7 py-3.5 font-semibold text-sm transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
                            >
                                Explore my work
                                <span className="inline-block transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
                            </button>
                            <a
                                href="https://github.com/dev-sarthak7"
                                target="_blank"
                                rel="noreferrer"
                                data-testid="hero-github-link"
                                aria-label="GitHub profile"
                                className="h-12 w-12 rounded-full hairline border flex items-center justify-center hover:bg-accent hover:-translate-y-0.5 transition-all duration-300"
                            >
                                <Github size={18} />
                            </a>
                            <a
                                href="https://www.linkedin.com/in/sarthak-s-borekar/"
                                target="_blank"
                                rel="noreferrer"
                                data-testid="hero-linkedin-link"
                                aria-label="LinkedIn profile"
                                className="h-12 w-12 rounded-full hairline border flex items-center justify-center hover:bg-accent hover:-translate-y-0.5 transition-all duration-300"
                            >
                                <Linkedin size={18} />
                            </a>
                            <a
                                href={PROFILE.twitter}
                                target="_blank"
                                rel="noreferrer"
                                data-testid="hero-twitter-link"
                                aria-label="X (Twitter) profile"
                                className="h-12 w-12 rounded-full hairline border flex items-center justify-center hover:bg-accent hover:-translate-y-0.5 transition-all duration-300"
                            >
                                <XIcon size={16} />
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.9 }}
                        className="lg:col-span-5 lg:justify-self-end"
                    >
                        <div className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground leading-loose text-left lg:text-right">
                            <p>{PROFILE.name}</p>
                            <p className="text-accent">Voice-first build · Wispr Flow × Emergent</p>
                        </div>
                    </motion.div>
                </div>
            </div>

            <motion.button
                onClick={() => scrollToSection("#about")}
                data-testid="hero-scroll-indicator"
                aria-label="Scroll to about section"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 1 }}
                className="absolute bottom-7 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-accent transition-colors"
            >
                <ArrowDown size={18} className="animate-bounce" />
            </motion.button>
        </section>
    );
}
