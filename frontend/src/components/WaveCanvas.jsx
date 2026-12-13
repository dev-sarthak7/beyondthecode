import { useEffect, useRef } from "react";

export default function WaveCanvas({ dark }) {
    const ref = useRef(null);
    const mouse = useRef({ x: 0.5, y: 0.5 });

    useEffect(() => {
        const canvas = ref.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        let raf;
        let t = 0;

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = canvas.offsetWidth * dpr;
            canvas.height = canvas.offsetHeight * dpr;
        };
        resize();
        window.addEventListener("resize", resize);

        const onMove = (e) => {
            mouse.current.x = e.clientX / window.innerWidth;
            mouse.current.y = e.clientY / window.innerHeight;
        };
        window.addEventListener("mousemove", onMove);

        const ink = dark ? "240,235,225" : "22,19,14";
        const accent = dark ? "255,107,53" : "232,80,26";
        const waves = [
            { amp: 70, freq: 1.4, speed: 0.35, y: 0.66, color: ink, alpha: 0.1, lw: 1.1, seed: 0 },
            { amp: 95, freq: 0.9, speed: 0.22, y: 0.76, color: ink, alpha: 0.07, lw: 1, seed: 2.4 },
            { amp: 45, freq: 2.1, speed: 0.5, y: 0.58, color: accent, alpha: 0.5, lw: 1.4, seed: 4.1 },
            { amp: 28, freq: 3.2, speed: 0.7, y: 0.5, color: accent, alpha: 0.22, lw: 1, seed: 6.0 },
        ];

        const draw = () => {
            const w = canvas.width;
            const h = canvas.height;
            ctx.clearRect(0, 0, w, h);
            t += 1;
            const mx = mouse.current.x - 0.5;
            const my = mouse.current.y - 0.5;

            waves.forEach((wv, i) => {
                ctx.beginPath();
                for (let x = 0; x <= w; x += 5) {
                    const p = x / w;
                    const env = Math.pow(Math.sin(p * Math.PI), 1.2);
                    const y =
                        h * wv.y +
                        Math.sin(p * Math.PI * 2 * wv.freq + t * 0.012 * wv.speed * 10 + wv.seed) *
                            wv.amp *
                            env *
                            (0.75 + 0.5 * mx) +
                        Math.sin(p * Math.PI * 6 * wv.freq + t * 0.02 + wv.seed) *
                            wv.amp *
                            0.28 *
                            env *
                            (0.8 + 0.4 * my);
                    x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
                }
                ctx.strokeStyle = `rgba(${wv.color},${wv.alpha})`;
                ctx.lineWidth = wv.lw;
                ctx.stroke();
            });
            raf = requestAnimationFrame(draw);
        };
        draw();

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", onMove);
        };
    }, [dark]);

    return (
        <canvas
            ref={ref}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
        />
    );
}
