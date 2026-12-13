import { useEffect } from "react";
import Lenis from "lenis";

export function scrollToSection(hash) {
    if (window.__lenis) {
        window.__lenis.scrollTo(hash, { offset: -72, duration: 1.4 });
    } else {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    }
}
