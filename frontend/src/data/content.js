export const PROFILE = {
    name: "Sarthak Satish Borekar",
    shortName: "Sarthak Borekar",
    tagline: "I build software, explore AI, and turn complex ideas into working systems.",
    intro:
        "Full-stack developer interested in applied AI, backend engineering, and product development — currently a computer science engineering student at VIT, graduating in 2027.",
    email: "sarthaksborekar@gmail.com",
    github: "https://github.com/dev-sarthak7",
    linkedin: "https://www.linkedin.com/in/sarthak-s-borekar/",
    twitter: "https://x.com/x_sarthaksb",
    leetcode: "https://leetcode.com/u/sarthaks7/",
    codeforces: "https://codeforces.com/profile/sarthaksb",
    education: "Computer Science Engineering, VIT · Class of 2027",
    availability: "Open to internships & collaborations",
};

export const NAV_LINKS = [
    { label: "Work", href: "#work" },
    { label: "How I Think", href: "#thinking" },
    { label: "Journey", href: "#journey" },
    { label: "Voice", href: "#voice" },
    { label: "Resume", href: "#resume" },
    { label: "Contact", href: "#contact" },
];

// ── Resume ────────────────────────────────────────────────────────────────
// Paste your Google Drive share link here (Drive → right-click the PDF →
// Share → Copy link). Anyone can view it; the download button converts it
// to a direct-download link automatically. Update this one line anytime.
export const RESUME = {
    driveUrl: "https://drive.google.com/file/d/10UAc9_aFVaUIC_F-Sfzs9yrQgJ-Wn0ue/view?usp=sharing",
    note: "Latest version — always this link",
};

export const CERTIFICATIONS = [
    {
        name: "Oracle Cloud Infrastructure 2025 Generative AI Professional",
        issuer: "Oracle",
        image: "/images/certs/genai-professional.png",
        url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=FFD51DA4CF520ADE3E764949CBE61BAB2CEDB6FF7F20F3B0200192E1B629CE5E",
    },
    {
        name: "Oracle Cloud Infrastructure Certified AI Foundations Associate",
        issuer: "Oracle",
        image: "/images/certs/ai-foundations.png",
        url: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=87E442DC06DA8BBF202BCA4784CD849A71364AF814533DAE8DCF7A6B652208D8",
    },
];

export const MARQUEE_ITEMS = [
    "Full-stack engineering",
    "Applied AI",
    "Backend systems",
    "RAG & vector search",
    "Voice-first development",
    "DSA & problem solving",
];

export const ABOUT_PARAGRAPHS = [
    "I'm Sarthak — a computer science engineering student at VIT, graduating in 2027 with a 9.08 CGPA. Most of what I actually know about software didn't come from a lecture hall. It came from breaking things, rebuilding them, and shipping until the thing worked.",
    "I started where most of us start: problem solving. DSA grind — 300+ problems on LeetCode, Codeforces contests, the whole ritual. It taught me something more useful than any single algorithm: how to sit with a problem that doesn't make sense yet, and break it down until it does.",
    "Then I got obsessed with building real things end to end. Full-stack — React on the front, Node.js and Express behind it, databases underneath. I shipped Documind and Neuroblitz, and both taught me the part tutorials skip: what breaks at 2 AM when real users touch your system.",
    "Lately I've been deep in AI — not as a buzzword, but as engineering. LLM applications, RAG pipelines, embeddings, vector search, and agentic AI that can actually do work. What excites me is the same thing that always has: taking a complex idea and turning it into a system that runs.",
];

export const HOW_I_THINK = [
    {
        num: "01",
        title: "Breaking down complex problems",
        body: "I never start at the keyboard. I restate the problem in one sentence — if I can't, I don't understand it yet. Then I separate what I know from what I'm assuming, because assumptions are where projects die. Finally I find the smallest version of the thing that could work end to end, and build that first. A thin vertical slice that runs beats a perfect horizontal layer that doesn't.",
    },
    {
        num: "02",
        title: "Choosing technologies",
        body: "Boring tech where reliability matters, new tech only where there's a real reason. Before picking anything I ask three questions: what problem does this actually solve, what does it cost me when it breaks at scale, and can I leave it in six months without a rewrite? In Documind, that's why documents flow through SQS instead of being processed inline — the queue is the least exciting part of the stack, and the reason the API never hangs.",
    },
    {
        num: "03",
        title: "Designing backend systems",
        body: "Data model first, API second, code last. If the data model is right, everything downstream is easy. I draw the flow before writing handlers — where does a request enter, what can fail, what should be async, what needs to survive a restart. Anything slow or unpredictable goes behind a queue; anything users wait for stays synchronous. One store, one job: vectors in Chroma, documents in S3, application state in MongoDB Atlas.",
    },
    {
        num: "04",
        title: "Debugging & troubleshooting",
        body: "Reproduce first — a bug you can't reproduce is a bug you can't fix. Then isolate: strip the system down until the failure disappears, and whatever you added back last is the problem. I read logs before code and question one assumption at a time, because the bug is almost never where I think it is. The hardest bugs I've hit lived in async boundaries — jobs that silently failed, messages that arrived twice — which is why I now design for failure explicitly.",
    },
    {
        num: "05",
        title: "Learning new technologies",
        body: "Docs get me started; a real project makes it stick. I pick something I genuinely want to build, hit the wall where the tutorial ends, and only then go deeper — reading source code when the docs run out. That's how Chroma DB, embeddings, and queue-based processing actually entered my toolkit: not through courses, but through a document platform I refused to leave half-built.",
    },
];

export const PROJECTS = [
    {
        id: "documind",
        slug: "documind",
        preview: "/images/documind.webp",
        index: "01",
        name: "Documind",
        kind: "AI Document Intelligence Platform",
        summary:
            "An AI-powered platform that lets you search and actually understand large documents. Ask a question in plain language, get a grounded answer with the source right there in context.",
        liveUrl: "https://documind.sarthaksb.me",
        liveLabel: "documind.sarthaksb.me",
        links: [
            { url: "https://github.com/dev-sarthak7/documind-frontend", label: "Frontend repo" },
            { url: "https://github.com/dev-sarthak7/documind-backend", label: "Backend repo" },
        ],
        stack: ["React", "Node.js", "Express", "Gemini embeddings", "Chroma DB", "MongoDB Atlas", "AWS S3", "AWS SQS"],
        caseStudy: [
            {
                label: "The problem",
                body: "Reading a 200-page PDF to find one answer is a broken workflow. Ctrl+F matches keywords, not meaning — it can't answer \"what does this document say about termination?\". Documind turns static documents into something you can have a conversation with: retrieval-augmented generation over your own files.",
            },
            {
                label: "Architecture",
                body: "When a document is uploaded it lands in AWS S3, and an SQS message queues the processing job — parsing never blocks the API. A worker pulls the job, extracts text from the PDF, splits it into semantically coherent chunks, and generates Gemini embeddings for each one. Embeddings are indexed in Chroma DB for vector search; document and user metadata live in MongoDB Atlas. At query time, the question is embedded, similarity search pulls the most relevant chunks, and the model answers grounded in that retrieved context — not in its imagination.",
            },
            {
                label: "Key decisions",
                body: "Queuing instead of inline processing was deliberate: PDF parsing is slow and unpredictable, and a queue keeps the API responsive while letting workers scale independently. Chroma handles vectors, MongoDB handles everything relational — each store does one job well instead of two badly. I chose RAG over fine-tuning because documents change constantly; retrieval stays current without ever retraining a model.",
            },
            {
                label: "Challenges",
                body: "Chunking was the hard part. Fixed-size chunks cut sentences in half and quietly destroyed retrieval quality — answers were only as good as the fragments they came from. Moving to semantically aware chunking, where boundaries respect meaning rather than character counts, was the single biggest quality jump in the whole system. The second lesson: a RAG pipeline is only as trustworthy as its citations, so surfacing which chunk an answer came from mattered as much as the answer itself.",
            },
        ],
        diagram: "rag",
    },
    {
        id: "neuroblitz",
        slug: "neuroblitz",
        preview: "/images/neuroblitz.webp",
        index: "02",
        name: "Neuroblitz",
        kind: "Brain Training Application",
        summary:
            "A brain-training application with a set of cognitive games — reaction, memory, focus — built on real accounts, saved scores, and a backend designed to be trusted with user data.",
        liveUrl: "https://neuroblitz.sarthaksb.me",
        liveLabel: "neuroblitz.sarthaksb.me",
        links: [
            { url: "https://github.com/dev-sarthak7/neuroblitz", label: "GitHub repo" },
        ],
        stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
        caseStudy: [
            {
                label: "The problem",
                body: "Most brain-training apps are toys: no accounts, no persistence, scores that reset when you close the tab. Neuroblitz treats a casual game with the seriousness of a real product — real authentication, a real database, and a backend that keeps player progress safe and consistent.",
            },
            {
                label: "Authentication architecture",
                body: "Registration hashes passwords with bcrypt before anything ever touches the database — plaintext never exists at rest. On login, the credentials are verified, a JWT is signed and returned, and the client sends it back as an Authorization: Bearer header on every request. Protected routes sit behind verification middleware that validates the token, rejects expired or tampered ones, and attaches the user to the request context so handlers never guess who they're serving. Tokens carry the minimum payload needed — an id and the essentials — because a JWT is signed, not secret.",
            },
            {
                label: "Backend implementation",
                body: "A clean Express REST API over MongoDB: models for users, game sessions and scores, with routes grouped by resource and middleware handling the cross-cutting concerns — auth, validation, error handling — so route handlers stay thin. Scores are validated before they're written, because a leaderboard you can post to with curl isn't a leaderboard.",
            },
            {
                label: "Challenges",
                body: "The interesting problems were at the edges: keeping game state smooth on the client while the server stays authoritative over scores, and handling the failure modes of auth gracefully — expired tokens mid-session, malformed headers, duplicate registrations. Building auth from scratch, rather than pasting in a library, is what made token lifecycles and middleware chains finally click.",
            },
        ],
        diagram: "auth",
    },
    {
        id: "risk-engine",
        slug: "risk-engine",
        index: "03",
        name: "AI/NLP Risk Engine",
        kind: "S&P Global & Crisil Campus Hackathon 2026 — built solo",
        summary:
            "An AI risk engine that turns financial news and tweets into trading signals, then uses them to rebalance a stock index and stress-test a portfolio.",
        links: [
            { url: "https://github.com/dev-sarthak7/vit-sarthak_satish_borekar-hackathon", label: "GitHub" },
            { url: "https://youtu.be/WODpTtzn3J0", label: "Demo video" },
        ],
        stats: [
            { value: "4,745", label: "signals processed" },
            { value: "16", label: "stocks covered" },
            { value: "60", label: "positions stress-tested" },
        ],
        stack: ["Python", "FinBERT", "Transformers (zero-shot)", "FastAPI", "Streamlit", "Pandas"],
        caseStudy: [
            {
                label: "The engine",
                body: "I built this solo for the S&P Global & Crisil Campus Hackathon 2026. The NLP engine scores financial text for sentiment with FinBERT, classifies events using keyword rules plus zero-shot classification, and combines both into a single impact score. I processed 4,745 signals across 16 stocks from a public stock-tweets dataset.",
            },
            {
                label: "Module A — Tactical Index Rebalancer",
                body: "Adjusts index weights based on sentiment, with weight caps and floors so the rebalance stays sane. It includes a weights-over-time chart and a backtest against an equal-weight benchmark, with a significance check so the result is a claim you can defend, not a chart that looks nice.",
            },
            {
                label: "Module B — Portfolio Stress Test",
                body: "Applies event-driven shocks, scaled by impact score, to a synthetic 60-position portfolio spanning loans, bonds, equities, swaps and FX forwards. Loans are stressed through expected credit loss, and a stress run triggers when impact reaches 7 or higher — so the system escalates exactly when the world gets loud.",
            },
            {
                label: "Delivery",
                body: "The engine is served through FastAPI, with a Streamlit dashboard organised into tabs for Module A, Module B, a signal blotter and the model taxonomy — so a judge could move from raw signal to stressed portfolio without ever touching the code.",
            },
        ],
        diagram: "risk",
    },
];

export const JOURNEY_PHASES = [
    {
        phase: "Phase 01",
        title: "Foundations — problem solving first",
        body: "DSA before frameworks. 300+ problems on LeetCode, regular Codeforces contests, and the habit of turning an unfamiliar problem into a familiar shape. This is still the base everything else stands on.",
        tags: ["DSA", "LeetCode 300+", "Codeforces"],
    },
    {
        phase: "Phase 02",
        title: "Full-stack — learning by shipping",
        body: "React, Node.js, Express, MongoDB — learned by building complete products instead of following along. Shipped Documind and Neuroblitz end to end: auth, async processing, deployment, the parts tutorials skip.",
        tags: ["React", "Node.js", "Express", "MongoDB"],
    },
    {
        phase: "Phase 03",
        title: "Applied AI — RAG, embeddings, agents",
        body: "Went deep on LLM applications: Gemini embeddings, Chroma DB, vector similarity search, and full RAG pipelines in production. Now exploring agentic AI — systems that plan and act, not just respond.",
        tags: ["RAG", "Gemini", "Chroma DB", "Agentic AI"],
    },
    {
        phase: "Phase 04",
        title: "The hackathon stage",
        body: "S&P Global & Crisil Campus Hackathon 2026 — built an NLP risk engine solo, from FinBERT sentiment scoring to a FastAPI backend and a Streamlit dashboard, over 4,745 real financial signals. Also earned a verified #463 of 4,094 finish in HackerRank's Orchestrate (October 2026 edition), building and deploying an AI agent.",
        tags: ["FinBERT", "FastAPI", "Streamlit"],
    },
];

export const METRICS = [
    { value: "300+", label: "DSA problems solved", href: "https://leetcode.com/u/sarthaks7/" },
    { value: "1510", label: "LeetCode contest rating", href: "https://leetcode.com/u/sarthaks7/" },
    { value: "1220", label: "Codeforces rating", href: "https://codeforces.com/profile/sarthaksb" },
];

export const VOICE_STEPS = [
    { step: "Idea", desc: "A thought appears — half-formed, worth keeping." },
    { step: "Voice", desc: "Spoken into Wispr Flow as it forms. No notes app, no friction." },
    { step: "Prompt", desc: "Wispr Flow shapes it into a precise instruction for the machine." },
    { step: "Implementation", desc: "Emergent turns the instruction into real, working code." },
    { step: "Iteration", desc: "Speak what feels off. Describe the change. See it again." },
    { step: "Product", desc: "The idea survives the journey — this page is one of them." },
];

export const VOICE_PROMPTS = [
    {
        chip: "“Build a hero section called Beyond the Code with a masked line reveal and a slow marquee below it.”",
        lines: [
            "<section className=\"relative min-h-screen\">",
            "  <motion.h1 initial={{ y: \"110%\" }} animate={{ y: 0 }}>",
            "    Beyond the Code",
            "  </motion.h1>",
            "  <Marquee items={MARQUEE_ITEMS} />",
            "</section>",
        ],
    },
    {
        chip: "“Add a case study for Documind — explain the RAG pipeline with a diagram, not paragraphs.”",
        lines: [
            "<CaseStudy project={documind}>",
            "  <Diagram kind=\"rag\"",
            "    steps={[S3, SQS, Chunking, Embeddings,",
            "      Chroma DB, Vector Search, Answer]} />",
            "</CaseStudy>",
        ],
    },
    {
        chip: "“Make the theme toggle feel warm — bone and ink, never pure black and white.”",
        lines: [
            ":root  { --background: 40 33% 94%;  /* warm bone  */ }",
            ".dark  { --background: 40 14% 6%;   /* warm ink   */ }",
            "--accent: #E8501A;  /* one signal, both themes */",
        ],
    },
];
