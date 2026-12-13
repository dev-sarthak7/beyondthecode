import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STEPS = [
    {
        k: "01",
        t: "Credentials submitted",
        d: "The login form posts the email and password over HTTPS. Nothing about the session exists yet — the server is the gatekeeper.",
    },
    {
        k: "02",
        t: "bcrypt verification",
        d: "The stored hash is compared against the submitted password. Plaintext never exists at rest — only the bcrypt hash ever touches the database.",
    },
    {
        k: "03",
        t: "JWT signed",
        d: "On success the server signs a JSON Web Token carrying the minimum payload needed — a user id and the essentials. A JWT is signed, not secret: anyone can read it, no one can forge it.",
    },
    {
        k: "04",
        t: "Bearer header",
        d: "The client stores the token and sends it back as an Authorization: Bearer header on every request that needs identity.",
    },
    {
        k: "05",
        t: "Middleware verification",
        d: "Protected routes sit behind verification middleware: it checks the signature, rejects expired or tampered tokens, and attaches the verified user to the request context.",
    },
    {
        k: "06",
        t: "Protected route",
        d: "The route handler never guesses who it's serving — the middleware already did. Handlers stay thin; identity is a solved problem by the time business logic runs.",
    },
];

export default function AuthDiagram() {
    const [active, setActive] = useState(0);

    return (
        <div data-testid="auth-diagram" className="rounded-3xl hairline border bg-card p-5 sm:p-8 relative overflow-hidden">
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(70% 100% at 85% 0%, rgb(var(--accent-raw) / 0.08), transparent 70%)",
                }}
            />
            <p className="relative font-mono text-[0.62rem] uppercase tracking-[0.25em] text-muted-foreground mb-6">
                Interactive · walk the auth journey
            </p>

            <div className="relative grid md:grid-cols-[1fr_1.2fr] gap-6">
                <div className="space-y-1.5">
                    {STEPS.map((s, i) => (
                        <button
                            key={s.k}
                            data-testid={`auth-step-${s.k}`}
                            onClick={() => setActive(i)}
                            className={`w-full text-left flex items-center gap-3 rounded-xl px-3.5 py-3 transition-all duration-300 ${
                                active === i
                                    ? "bg-accent/10 text-accent hairline border border-accent/40"
                                    : "text-muted-foreground hover:text-foreground hover:bg-accent/5"
                            }`}
                        >
                            <span className="font-mono text-[0.62rem]">{s.k}</span>
                            <span className="text-sm font-semibold">{s.t}</span>
                        </button>
                    ))}
                </div>

                <div>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={active}
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.35 }}
                            data-testid="auth-step-detail"
                            className="rounded-2xl hairline border bg-background p-5 sm:p-6"
                        >
                            <p className="font-mono text-xs text-accent mb-2">{STEPS[active].k}</p>
                            <p className="font-display font-bold tracking-tight text-lg">
                                {STEPS[active].t}
                            </p>
                            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                                {STEPS[active].d}
                            </p>
                        </motion.div>
                    </AnimatePresence>

                    <div className="mt-4 rounded-2xl hairline border bg-background p-5">
                        <p className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-muted-foreground mb-3">
                            Anatomy of the token
                        </p>
                        <div className="flex overflow-hidden rounded-lg hairline border font-mono text-[0.6rem] sm:text-xs">
                            <span className="px-3 py-2.5 bg-accent/15 text-accent">header</span>
                            <span className="px-3 py-2.5 border-x hairline">payload</span>
                            <span className="px-3 py-2.5 text-muted-foreground">signature</span>
                        </div>
                        <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
                            Three dot-separated parts. The signature is what makes tampering detectable —
                            change one character of the payload and verification fails.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
