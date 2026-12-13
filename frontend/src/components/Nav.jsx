import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import Logo from "./Logo";
import { NAV_LINKS } from "../data/content";
import { scrollToSection } from "../lib/smooth";
import { useTheme } from "../lib/theme";

export default function Nav() {
    const { theme, toggleTheme } = useTheme();
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("");
    const { scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const obs = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) setActiveSection("#" + e.target.id);
                });
            },
            { rootMargin: "-35% 0px -55% 0px" }
        );
        NAV_LINKS.forEach((l) => {
            const el = document.getElementById(l.href.slice(1));
            if (el) obs.observe(el);
        });
        return () => obs.disconnect();
    }, []);

    const go = (e, href) => {
        e.preventDefault();
        setOpen(false);
        if (location.pathname !== "/") {
            navigate("/");
            setTimeout(() => scrollToSection(href), 400);
        } else {
            scrollToSection(href);
        }
    };

    return (
        <header
            className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
                scrolled ? "glass hairline border-b py-3" : "py-5"
            }`}
        >
            <motion.div
                data-testid="scroll-progress-bar"
                aria-hidden="true"
                style={{ scaleX: progress }}
                className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-accent z-[60]"
            />
            <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
                <a
                    href="#top"
                    data-testid="nav-home-link"
                    onClick={(e) => go(e, "#top")}
                    className="flex items-center gap-3 group"
                >
                    <Logo className="h-8 w-8 transition-transform duration-500 group-hover:rotate-[8deg]" />
                    <span className="font-display font-bold tracking-tight text-xs sm:text-sm whitespace-nowrap">
                        Sarthak <span className="text-muted-foreground font-semibold">Satish Borekar</span>
                    </span>
                </a>

                <nav className="hidden md:flex items-center gap-8">
                    {NAV_LINKS.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            data-testid={`nav-${l.label.toLowerCase().replace(/\s/g, "-")}-link`}
                            onClick={(e) => go(e, l.href)}
                            className={`nav-link font-mono text-xs uppercase tracking-[0.18em] transition-colors duration-300 ${
                                activeSection === l.href
                                    ? "nav-link-active text-accent"
                                    : "text-muted-foreground hover:text-foreground"
                            }`}
                        >
                            {l.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-2 sm:gap-3">
                    <button
                        data-testid="theme-toggle-btn"
                        onClick={toggleTheme}
                        aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
                        className="h-10 w-10 rounded-full hairline border flex items-center justify-center hover:rotate-12 hover:text-accent transition-all duration-300"
                    >
                        {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
                    </button>
                    <button
                        data-testid="mobile-menu-btn"
                        aria-label="Toggle menu"
                        onClick={() => setOpen(!open)}
                        className="md:hidden h-10 w-10 rounded-full hairline border flex items-center justify-center"
                    >
                        {open ? <X size={17} /> : <Menu size={17} />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.nav
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden glass hairline border-b mt-3 px-6 py-5 flex flex-col gap-4"
                    >
                        {NAV_LINKS.map((l) => (
                            <a
                                key={l.href}
                                href={l.href}
                                onClick={(e) => go(e, l.href)}
                                data-testid={`mobile-${l.label.toLowerCase().replace(/\s/g, "-")}-link`}
                                className="font-display text-lg font-semibold tracking-tight"
                            >
                                {l.label}
                            </a>
                        ))}
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
}
