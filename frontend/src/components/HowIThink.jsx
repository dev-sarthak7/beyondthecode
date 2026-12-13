import { useState } from "react";
import { SectionHead, FadeUp } from "./Reveal";
import { HOW_I_THINK } from "../data/content";

export default function HowIThink() {
    const [open, setOpen] = useState(0);

    return (
        <section id="thinking" data-testid="how-i-think-section" className="py-24 md:py-36 hairline border-t">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <SectionHead
                    eyebrow="How I think"
                    title={
                        <>
                            Engineering is a way of{" "}
                            <em className="font-serif italic font-medium text-accent">seeing</em>,
                            not a stack.
                        </>
                    }
                />
                <div>
                    {HOW_I_THINK.map((item, i) => {
                        const isOpen = open === i;
                        return (
                            <FadeUp key={item.num} delay={i * 0.05}>
                                <div className="hairline border-b first:border-t group">
                                    <button
                                        data-testid={`thinking-toggle-${item.num}`}
                                        onClick={() => setOpen(isOpen ? -1 : i)}
                                        aria-expanded={isOpen}
                                        className="w-full flex items-center gap-5 sm:gap-8 py-6 sm:py-8 text-left"
                                    >
                                        <span
                                            className={`font-mono text-xs sm:text-sm transition-colors duration-300 ${
                                                isOpen ? "text-accent" : "text-muted-foreground"
                                            }`}
                                        >
                                            {item.num}
                                        </span>
                                        <span
                                            className={`font-display text-lg sm:text-2xl lg:text-3xl font-bold tracking-tight flex-1 transition-colors duration-300 ${
                                                isOpen ? "text-accent" : "group-hover:text-accent"
                                            }`}
                                        >
                                            {item.title}
                                        </span>
                                        <span
                                            className={`text-2xl leading-none transition-transform duration-500 ${
                                                isOpen ? "rotate-45 text-accent" : "text-muted-foreground"
                                            }`}
                                            aria-hidden="true"
                                        >
                                            +
                                        </span>
                                    </button>
                                    <div
                                        className="grid transition-[grid-template-rows] duration-500 ease-out"
                                        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                                    >
                                        <div className="overflow-hidden">
                                            <p className="pb-8 sm:pl-16 sm:pr-24 max-w-3xl text-sm sm:text-base text-muted-foreground leading-relaxed">
                                                {item.body}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </FadeUp>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
