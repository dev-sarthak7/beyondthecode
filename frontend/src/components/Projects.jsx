import { SectionHead } from "./Reveal";
import { PROJECTS } from "../data/content";
import ProjectBlock from "./ProjectBlock";

export default function Projects() {
    return (
        <section id="work" data-testid="projects-section" className="py-24 md:py-36">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <SectionHead
                    eyebrow="Selected work"
                    title={
                        <>
                            Case studies, not{" "}
                            <em className="font-serif italic font-medium text-accent">screenshots</em>.
                        </>
                    }
                />
                {PROJECTS.map((p, i) => (
                    <ProjectBlock key={p.id} project={p} flip={i % 2 === 1} />
                ))}
            </div>
        </section>
    );
}
