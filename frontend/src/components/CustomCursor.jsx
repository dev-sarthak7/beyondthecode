import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
    const [enabled, setEnabled] = useState(false);
    const [hovering, setHovering] = useState(false);
    const [pressed, setPressed] = useState(false);
    const x = useMotionValue(-100);
    const y = useMotionValue(-100);
    const sx = useSpring(x, { stiffness: 1300, damping: 70, mass: 0.25 });
    const sy = useSpring(y, { stiffness: 1300, damping: 70, mass: 0.25 });

    useEffect(() => {
        if (!window.matchMedia("(pointer: fine)").matches) return;
        setEnabled(true);
        document.body.classList.add("custom-cursor-active");
        const move = (e) => {
            x.set(e.clientX);
            y.set(e.clientY);
            const t = e.target.closest?.(
                "a,button,[role='button'],input,textarea,select,label"
            );
            setHovering(!!t);
        };
        const down = () => setPressed(true);
        const up = () => setPressed(false);
        window.addEventListener("mousemove", move, { passive: true });
        window.addEventListener("mousedown", down);
        window.addEventListener("mouseup", up);
        return () => {
            document.body.classList.remove("custom-cursor-active");
            window.removeEventListener("mousemove", move);
            window.removeEventListener("mousedown", down);
            window.removeEventListener("mouseup", up);
        };
    }, [x, y]);

    if (!enabled) return null;

    return (
        <motion.div
            data-testid="custom-cursor"
            aria-hidden="true"
            style={{ x: sx, y: sy }}
            className="custom-cursor"
            data-hovering={hovering}
            data-pressed={pressed}
        >
            <div className="custom-cursor-inner">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="#F0EBE1">
                    <path d="M4.5 2.5 L20 12.2 L12.4 13.6 L9.2 20.5 Z" />
                </svg>
            </div>
        </motion.div>
    );
}
