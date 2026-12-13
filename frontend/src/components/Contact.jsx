import { useState } from "react";
import { Github, Linkedin, Mail, ArrowUpRight, Copy } from "lucide-react";
import { toast } from "sonner";
import Logo from "./Logo";
import XIcon from "./XIcon";
import { FadeUp } from "./Reveal";
import { PROFILE } from "../data/content";
import { scrollToSection } from "../lib/smooth";

export default function Contact() {
    const [copied, setCopied] = useState(false);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopied(true);
            toast.success("Email copied to clipboard");
            setTimeout(() => setCopied(false), 2000);
        } catch {
            toast.error("Couldn't copy — email is " + PROFILE.email);
        }
    };

    return (
        <footer id="contact" data-testid="contact-section" className="pt-24 md:pt-36 pb-10 hairline border-t relative overflow-hidden">
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(80% 60% at 50% 100%, rgb(var(--accent-raw) / 0.07), transparent 70%)",
                }}
            />
            <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
                <FadeUp>
                    <p className="eyebrow mb-6">Contact</p>
                    <h2 className="font-display font-extrabold tracking-tightest leading-[0.95] text-[clamp(2.6rem,8vw,6.5rem)] max-w-4xl">
                        Let's build something{" "}
                        <em className="font-serif italic font-medium text-accent">worth talking about</em>.
                    </h2>
                    <p className="mt-8 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed">
                        If you're hiring, building, or just thinking out loud about applied AI and
                        full-stack systems — my inbox is open. Collaboration over small talk, always.
                    </p>
                </FadeUp>

                <FadeUp delay={0.1}>
                    <div className="mt-12 flex flex-wrap items-center gap-4">
                        <button
                            data-testid="copy-email-btn"
                            onClick={copyEmail}
                            className="group inline-flex items-center gap-3 rounded-full bg-primary text-primary-foreground px-7 py-4 font-semibold text-sm transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
                        >
                            <Mail size={16} />
                            {PROFILE.email}
                            {copied ? <Copy size={15} className="animate-pulse" /> : null}
                        </button>
                        <a
                            href={`mailto:${PROFILE.email}`}
                            data-testid="mailto-link"
                            className="inline-flex items-center gap-2 rounded-full hairline border px-6 py-4 text-sm font-semibold hover:bg-accent transition-colors duration-300"
                        >
                            Write to me <ArrowUpRight size={15} />
                        </a>
                    </div>

                    <div className="mt-10 flex flex-wrap gap-4">
                        {[
                            { href: PROFILE.github, label: "GitHub", testid: "contact-github-link" },
                            { href: PROFILE.linkedin, label: "LinkedIn", testid: "contact-linkedin-link" },
                            { href: PROFILE.twitter, label: "X / Twitter", testid: "contact-twitter-link" },
                            { href: PROFILE.leetcode, label: "LeetCode", testid: "contact-leetcode-link" },
                            { href: PROFILE.codeforces, label: "Codeforces", testid: "contact-codeforces-link" },
                        ].map((l) => (
                            <a
                                key={l.label}
                                href={l.href}
                                target="_blank"
                                rel="noreferrer"
                                data-testid={l.testid}
                                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-accent transition-colors duration-300"
                            >
                                {l.label}
                                <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </a>
                        ))}
                    </div>
                </FadeUp>

                <div className="mt-24 pt-8 hairline border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                    <div className="flex items-center gap-3">
                        <Logo className="h-7 w-7" />
                        <div>
                            <p className="font-display font-bold text-sm tracking-tight">{PROFILE.name}</p>
                            <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground mt-0.5">
                                © {new Date().getFullYear()} · Built with voice — Wispr Flow × Emergent
                            </p>
                        </div>
                    </div>
                    <button
                        data-testid="back-to-top-btn"
                        onClick={() => scrollToSection("#top")}
                        className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground hover:text-accent transition-colors"
                    >
                        Back to top ↑
                    </button>
                </div>
            </div>
        </footer>
    );
}
