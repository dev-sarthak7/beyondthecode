import React, { useEffect, useState } from "react";
import Lenis from "lenis";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { ThemeContext } from "./lib/theme";
import CustomCursor from "./components/CustomCursor";
import ScrollToTop from "./components/ScrollToTop";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Projects from "./components/Projects";
import HowIThink from "./components/HowIThink";
import Journey from "./components/Journey";
import VoiceSection from "./components/VoiceSection";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import CaseStudyDocumind from "./pages/CaseStudyDocumind";
import CaseStudyNeuroblitz from "./pages/CaseStudyNeuroblitz";
import CaseStudyRiskEngine from "./pages/CaseStudyRiskEngine";

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { error: null };
    }
    static getDerivedStateFromError(error) {
        return { error };
    }
    render() {
        if (this.state.error) {
            return (
                <div className="min-h-screen flex items-center justify-center p-8 text-center">
                    <p>Something went wrong — please refresh the page.</p>
                </div>
            );
        }
        return this.props.children;
    }
}

function Home() {
    return (
        <div className="grain relative">
            <Nav />
            <main>
                <Hero />
                <Marquee />
                <About />
                <Projects />
                <HowIThink />
                <Journey />
                <VoiceSection />
                <Resume />
                <Contact />
            </main>
        </div>
    );
}

function Shell() {
    const [theme, setTheme] = useState(() => {
        if (typeof window === "undefined") return "dark";
        return localStorage.getItem("sb-theme") || "dark";
    });

    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
        localStorage.setItem("sb-theme", theme);
    }, [theme]);

    useEffect(() => {
        const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
        window.__lenis = lenis;
        let raf;
        const loop = (t) => {
            lenis.raf(t);
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(raf);
            lenis.destroy();
            window.__lenis = null;
        };
    }, []);

    const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <BrowserRouter>
                <ScrollToTop />
                <CustomCursor />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/work/documind" element={<CaseStudyDocumind />} />
                    <Route path="/work/neuroblitz" element={<CaseStudyNeuroblitz />} />
                    <Route path="/work/risk-engine" element={<CaseStudyRiskEngine />} />
                    <Route path="*" element={<Home />} />
                </Routes>
                <Toaster position="bottom-center" theme={theme} richColors />
            </BrowserRouter>
        </ThemeContext.Provider>
    );
}

export default function App() {
    return (
        <ErrorBoundary>
            <Shell />
        </ErrorBoundary>
    );
}
