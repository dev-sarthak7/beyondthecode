import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, RotateCcw } from "lucide-react";

const STAGES = [
    {
        k: "01",
        t: "Document upload",
        d: "A user drops a PDF into Documind. From this moment everything is asynchronous — the upload request returns immediately while the heavy work happens elsewhere.",
    },
    {
        k: "02",
        t: "AWS S3",
        d: "The raw file lands in S3 — durable storage, fully decoupled from the API servers. The web tier never touches file bytes again.",
    },
    {
        k: "03",
        t: "AWS SQS queue",
        d: "An SQS message queues the processing job. Parsing never blocks the API, workers scale independently of web servers, and a crashed job isn't lost — it stays in the queue.",
    },
    {
        k: "04",
        t: "Parse & chunk",
        d: "A worker extracts text from the PDF and splits it into semantically coherent chunks. Boundaries respect meaning — sentences and ideas stay intact — because retrieval quality is decided here.",
    },
    {
        k: "05",
        t: "Gemini embeddings",
        d: "Each chunk is converted into a vector that captures its meaning, so 'termination clause' and 'end of agreement' land close together in vector space.",
    },
    {
        k: "06",
        t: "Chroma DB + MongoDB Atlas",
        d: "Vectors are indexed in Chroma DB for similarity search; document and user metadata live in MongoDB Atlas. Each store does exactly one job.",
    },
    {
        k: "07",
        t: "Grounded answer",
        d: "At query time the question is embedded, similarity search pulls the most relevant chunks, and the model answers grounded in that retrieved context — with the source surfaced, not hallucinated.",
    },
];

export default function RagDiagram() {
    const [active, setActive] = useState(0);
    const [playing, setPlaying] = useState(false);
    const timer = useRef(null);

    useEffect(() => () => clearInterval(timer.current), []);

    const play = () => {
        clearInterval(timer.current);
        setPlaying(true);
        setActive(0);
        let i = 0;
        timer.current = setInterval(() => {
            i += 1;
            if (i >= STAGES.length) {
                clearInterval(timer.current);
                setPlaying(false);
                return;
            }
            setActive(i);
        }, 1100);
    };

    const stop = () => {
        clearInterval(timer.current);
        setPlaying(false);
    };

    return (
        <div data-testid="rag-diagram" className="rounded-3xl hairline border bg-card p-5 sm:p-8 relative overflow-hidden">
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(70% 100% at 15% 0%, rgb(var(--accent-raw) / 0.08), transparent 70%)",
                }}
            />
            <div className="relative flex items-center justify-between gap-4 mb-6">
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.25em] text-muted-foreground">
                    Interactive · click any stage
                </p>
                <button
                    data-testid="rag-play-btn"
                    onClick={playing ? stop : play}
                    className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-xs font-semibold transition-transform hover:scale-105 active:scale-95"
                >
                    {playing ? <RotateCcw size={13} /> : <Play size={13} />}
                    {playing ? "Stop" : "Run the flow"}
                </button>
            </div>

            <div className="relative flex flex-wrap gap-2">
                {STAGES.map((s, i) => (
                    <button
                        key={s.k}
                        data-testid={`rag-stage-${s.k}`}
                        onClick={() => { stop(); setActive(i); }}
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
                    data-testid="rag-stage-detail"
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
        </div>
    );
}
