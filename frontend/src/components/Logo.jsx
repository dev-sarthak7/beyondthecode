export default function Logo({ className = "h-8 w-8" }) {
    return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
            <rect width="64" height="64" rx="14" className="fill-foreground" />
            <g
                stroke="rgb(var(--accent-raw))"
                strokeWidth="5"
                strokeLinecap="round"
            >
                <line x1="14" y1="26" x2="14" y2="38" />
                <line x1="24" y1="18" x2="24" y2="46" />
                <line x1="34" y1="10" x2="34" y2="54" />
                <line x1="44" y1="20" x2="44" y2="44" />
                <line x1="54" y1="28" x2="54" y2="36" />
            </g>
        </svg>
    );
}
