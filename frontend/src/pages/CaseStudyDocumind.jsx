import CaseShell, { CaseSection, StackGrid } from "../components/case/CaseShell";
import RagDiagram from "../components/case/RagDiagram";
import { PROJECTS } from "../data/content";

const STACK = [
    { name: "React", role: "The conversation interface — questions in, grounded answers out." },
    { name: "Node.js + Express", role: "The API tier — uploads, queries, and orchestration." },
    { name: "MongoDB Atlas", role: "Users, documents and metadata — everything relational." },
    { name: "AWS S3", role: "Durable storage for the raw PDFs, decoupled from the API." },
    { name: "AWS SQS", role: "The buffer between upload and processing — nothing blocks, nothing is lost." },
    { name: "Gemini embeddings", role: "Turns each chunk into a vector that captures meaning." },
    { name: "Chroma DB", role: "The vector index that makes 'find by meaning' fast." },
];

const DECISIONS = [
    {
        t: "Queue over inline processing",
        d: "PDF parsing is slow and unpredictable. Processing inline would hang API workers under load and couple upload traffic to parsing traffic. SQS keeps the API responsive and lets workers scale independently — the least exciting part of the stack, and the reason it holds up.",
    },
    {
        t: "The right store for each job",
        d: "Vectors in Chroma, files in S3, application state in MongoDB Atlas. Forcing one store to do everything means doing everything badly; splitting them means each query path is simple and fast.",
    },
    {
        t: "RAG over fine-tuning",
        d: "Documents change constantly — retraining a model per upload is a non-starter. Retrieval keeps answers current with the actual file, with zero training pipeline to maintain.",
    },
    {
        t: "Citations as a first-class output",
        d: "A RAG system is only as trustworthy as its sources. Surfacing which chunk an answer came from mattered as much as the answer itself — it turns 'trust me' into 'check for yourself'.",
    },
];

export default function CaseStudyDocumind() {
    const project = PROJECTS.find((p) => p.id === "documind");
    const next = PROJECTS.find((p) => p.id === "neuroblitz");

    return (
        <CaseShell project={project} next={next}>
            <CaseSection num="01" title="The problem">
                <div className="max-w-3xl space-y-5 text-sm sm:text-base text-muted-foreground leading-relaxed">
                    <p>
                        Reading a 200-page PDF to find one answer is a broken workflow. Ctrl+F
                        matches keywords, not meaning — it can't answer "what does this document
                        say about termination?". The knowledge is in the file; the understanding
                        isn't accessible.
                    </p>
                    <p>
                        Documind turns static documents into something you can have a conversation
                        with: retrieval-augmented generation over your own files. Ask a question in
                        plain language, get an answer grounded in the actual document — with the
                        source right there in context.
                    </p>
                </div>
            </CaseSection>

            <CaseSection num="02" title="The architecture, stage by stage">
                <RagDiagram />
            </CaseSection>

            <CaseSection num="03" title="The stack and what each piece does">
                <StackGrid items={STACK} />
            </CaseSection>

            <CaseSection num="04" title="Implementation details">
                <div className="max-w-3xl space-y-5 text-sm sm:text-base text-muted-foreground leading-relaxed">
                    <p>
                        <span className="text-foreground font-semibold">Semantic chunking.</span>{" "}
                        Fixed-size chunks cut sentences in half and quietly destroyed retrieval
                        quality — answers were only as good as the fragments they came from. Moving
                        to semantically aware chunking, where boundaries respect meaning rather
                        than character counts, was the single biggest quality jump in the system.
                    </p>
                    <p>
                        <span className="text-foreground font-semibold">Asynchronous processing.</span>{" "}
                        Upload lands in S3, an SQS message queues the job, a worker parses and
                        embeds. The user sees "processing" instead of a frozen spinner — and the
                        API never breaks a sweat, no matter how large the document.
                    </p>
                    <p>
                        <span className="text-foreground font-semibold">The query path.</span>{" "}
                        Question in → embed → vector similarity search in Chroma → top chunks
                        retrieved → the model answers grounded in that context. Every answer points
                        back to the chunk it came from.
                    </p>
                </div>
            </CaseSection>

            <CaseSection num="05" title="Engineering decisions">
                <div className="grid md:grid-cols-2 gap-4">
                    {DECISIONS.map((d, i) => (
                        <div
                            key={d.t}
                            data-testid={`documind-decision-${i}`}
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
                        The hardest problems weren't in the AI — they were in the plumbing.
                        Queues, chunk boundaries, and failure modes taught me more about backend
                        engineering than any model integration did.
                    </p>
                    <p>
                        And the biggest lesson about RAG: a pipeline is only as trustworthy as its
                        citations. An answer without a source is a guess with confidence.
                    </p>
                </div>
            </CaseSection>
        </CaseShell>
    );
}
