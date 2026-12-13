import { MARQUEE_ITEMS } from "../data/content";

export default function Marquee() {
    const row = MARQUEE_ITEMS.map((item, i) => (
        <span key={i} className="inline-flex items-center gap-8 pr-8">
            <span className="font-display text-3xl sm:text-5xl font-bold tracking-tight whitespace-nowrap">
                {item}
            </span>
            <span className="text-accent text-2xl" aria-hidden="true">
                ✳
            </span>
        </span>
    ));

    return (
        <div
            data-testid="editorial-marquee"
            aria-hidden="true"
            className="relative py-10 sm:py-14 overflow-hidden hairline border-y select-none"
        >
            <div className="flex w-max animate-marquee marquee-track">
                <div className="flex opacity-90">{row}</div>
                <div className="flex opacity-90" aria-hidden="true">{row}</div>
            </div>
        </div>
    );
}
