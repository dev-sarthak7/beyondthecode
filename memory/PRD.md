PRD — Sarthak Satish Borekar: "Beyond the Code" Portfolio (Wispr Flow Challenge)
Original problem statement
Premium, highly creative personal portfolio for Sarthak Satish Borekar (CS @ VIT, 2027), built for the Wispr Flow voice-first hiring challenge. Editorial-minimal (Apple-inspired), dual dark/light theme with toggle, kinetic hero, detailed project case studies, "How I Think" engineering-mindset section, journey timeline with real ratings, "An Idea Spoken Into Existence" Wispr Flow section with reserved screenshot/recording slots, elegant contact. No backend, auth, or fabricated facts.

User decisions (from ask_human)
Dual theme toggle, warm and unique — never pure black/white
Email: sarthaksborekar@gmail.com
GitHub: github.com/dev-sarthak7 (inferred from hackathon repo URL)
LinkedIn: PLACEHOLDER linkedin.com/in/sarthak-borekar — user said "I'll type them now" but never supplied it; must be corrected
Project 3: S&P Global & Crisil Hackathon 2026 AI/NLP Risk Engine (full detail provided, built solo)
Ratings: Codeforces 1220 (@sarthaksb), LeetCode contest 1510 (@sarthaks7), 300+ LeetCode problems
Live links: documind.sarthaksb.me, neuroblitz.sarthaksb.me
Architecture (frontend-only)
React 19 + Tailwind (CRACO), framer-motion 11, lenis smooth scroll, sonner toasts, lucide icons
Design system in index.css CSS vars: warm bone light / warm ink dark, shared vermilion signal accent (--accent-raw), Syne display + Fraunces italic + Manrope body + JetBrains Mono labels
src/data/content.js — single source of content (no fabrication)
Components: Nav, Hero (canvas voice-waveform bg + masked line reveal + parallax), Marquee, About, Projects + ProjectBlock (case-study accordions + system-flow chip diagrams), HowIThink (expandable rows), Journey (metrics + timeline), VoiceSection (dictation demo + pipeline + reserved media slots), Contact (copy-email + footer)
Custom SVG waveform logo mark, used as favicon
SEO meta + OG tags in index.html
Implemented (2026-11-04)
Full single-page portfolio, all 7 sections, both themes, mobile-responsive (390px verified), Lenis smooth scroll, all nav anchors work
Iteration 2: full name nav branding; Resume section (Drive link); scroll progress bar; nav underline hover; marquee pause; Journey rail + metrics hint; grid overflow fixes
Iteration 3: real LinkedIn + X handle; reserved Voice slots removed; project preview screenshots in showcase & case pages; GitHub repos linked; two Oracle certification badge cards; case-study routes /work/documind and /work/neuroblitz with interactive diagrams — react-router added, ScrollToTop, Nav router-aware
Iteration 4: exact resume Drive file link wired (download auto-converts to uc?export=download); /work/risk-engine case page with clickable pipeline + impact-score slider (stress trigger at ≥7, per real spec); Oracle badge images on certification cards (fetched from Oracle certview); OG share card generated (og-image.jpg) with OG/Twitter meta tags; cursor reworked — faster spring (stiffness 1300), glass circle (backdrop blur, hairline border) instead of solid dark square, accent tint on hover
Iteration 5: Journey timeline redesigned — alternating editorial rows with giant outlined ghost phase numbers (hover fill effect) replacing the sparse rail layout, eliminating the empty right-side space; nav scrollspy highlights the active section; ratings copy fixed (300+ = total DSA problems, resume card shows LeetCode rating 1510)
Iteration 6: CGPA 9.08 added to About; HackerRank Orchestrate (Oct 2026, AI agent, #463/4,094 verified) added to hackathon phase; quality audit run — no console errors, no broken links/images, a11y labels verified, both themes and all 4 routes checked
Backlog
P1: OG image asset; deploy
P1: Case-study deep-dive subpages per project; certifications section when user supplies real ones
P2: OG image asset; deploy