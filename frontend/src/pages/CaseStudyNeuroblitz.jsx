import CaseShell, { CaseSection, StackGrid } from "../components/case/CaseShell";
import AuthDiagram from "../components/case/AuthDiagram";
import { PROJECTS } from "../data/content";

const GAMES = [
    { name: "Flash Type", cat: "Attention + Speed", desc: "A word flashes briefly — type it before it vanishes." },
    { name: "Sequence Grid", cat: "Memory", desc: "Tiles light up in a pattern — repeat the sequence." },
    { name: "N-Back", cat: "Working Memory", desc: "Does this letter match the one from N steps ago?" },
    { name: "Math Sprint", cat: "Processing Speed", desc: "Solve as many equations as possible in 60 seconds." },
    { name: "Stroop Test", cat: "Inhibition", desc: "Name the ink color, not the word. Classic brain conflict." },
];

const STACK = [
    { name: "React", role: "Game interfaces and the player dashboard." },
    { name: "Node.js + Express", role: "REST API — auth, scores, and player data." },
    { name: "MongoDB", role: "Users, game sessions, scores and leaderboards." },
    { name: "JWT + bcrypt", role: "Stateless authentication built from first principles." },
];

const DECISIONS = [
    {
        t: "Auth from scratch, not from a library",
        d: "Pasting in an auth SDK works, but building the token lifecycle, hashing, and middleware chain by hand is what made the mechanics actually click. Expired tokens mid-session, malformed headers, duplicate registrations — handling the failure modes taught more than the happy path ever could.",
    },
    {
        t: "The server is authoritative over scores",
        d: "Scores are validated before they're written, because a leaderboard you can post to with curl isn't a leaderboard. The client renders the game; the server decides what counts.",
    },
    {
        t: "Minimum viable token payload",
        d: "The JWT carries an id and the essentials — nothing more. A token is signed, not secret, so anything sensitive stays server-side.",
    },
];

export default function CaseStudyNeuroblitz() {
    const project = PROJECTS.find((p) => p.id === "neuroblitz");
    const next = PROJECTS.find((p) => p.id === "risk-engine");

    return (
        <CaseShell project={project} next={next}>
            <CaseSection num="01" title="The problem">
                <div className="max-w-3xl space-y-5 text-sm sm:text-base text-muted-foreground leading-relaxed">
                    <p>
                        Most brain-training apps are toys: no accounts, no persistence, scores that
                        reset when you close the tab. The games are simple on purpose — the
                        engineering underneath doesn't have to be.
                    </p>
                    <p>
                        Neuroblitz treats a casual game with the seriousness of a real product:
                        real authentication, a real database, and a backend that keeps player
                        progress safe and consistent across sessions and devices.
                    </p>
                </div>
            </CaseSection>

            <CaseSection num="02" title="Five games, five cognitive targets">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {GAMES.map((g, i) => (
                        <div
                            key={g.name}
                            data-testid={`neuroblitz-game-${i}`}
                            className="rounded-2xl hairline border bg-card p-5 hover:-translate-y-1 hover:border-accent transition-all duration-300"
                        >
                            <p className="font-display font-bold tracking-tight">{g.name}</p>
                            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{g.desc}</p>
                            <p className="mt-4 font-mono text-[0.58rem] uppercase tracking-[0.2em] text-accent">
                                {g.cat}
                            </p>
                        </div>
                    ))}
                    <div className="rounded-2xl hairline border border-dashed p-5 flex items-center justify-center">
                        <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground text-center">
                            Scores persist · dashboard tracks progress
                        </p>
                    </div>
                </div>
            </CaseSection>

            <CaseSection num="03" title="Authentication architecture, walked through">
                <AuthDiagram />
            </CaseSection>

            <CaseSection num="04" title="Backend implementation">
                <div className="max-w-3xl space-y-5 text-sm sm:text-base text-muted-foreground leading-relaxed">
                    <p>
                        A clean Express REST API over MongoDB: models for users, game sessions and
                        scores, with routes grouped by resource. Middleware handles the
                        cross-cutting concerns — auth, validation, error handling — so route
                        handlers stay thin and readable.
                    </p>
                    <p>
                        Registration hashes passwords with bcrypt before anything touches the
                        database. Login verifies and signs a JWT. Every protected route passes
                        through verification middleware that validates the token and attaches the
                        user to the request context — handlers never guess who they're serving.
                    </p>
                </div>
            </CaseSection>

            <CaseSection num="05" title="Engineering decisions">
                <div className="grid md:grid-cols-3 gap-4">
                    {DECISIONS.map((d, i) => (
                        <div
                            key={d.t}
                            data-testid={`neuroblitz-decision-${i}`}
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
                        The interesting problems were at the edges: keeping game state smooth on
                        the client while the server stays authoritative over scores, and handling
                        every ugly auth failure mode gracefully instead of pretending tokens never
                        expire.
                    </p>
                </div>
            </CaseSection>
        </CaseShell>
    );
}
