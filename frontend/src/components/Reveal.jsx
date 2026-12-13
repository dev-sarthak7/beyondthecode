import { motion } from "framer-motion";

export const easeOutExpo = [0.16, 1, 0.3, 1];

export function FadeUp({ children, delay = 0, className = "", ...rest }) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.9, delay, ease: easeOutExpo }}
            {...rest}
        >
            {children}
        </motion.div>
    );
}

export function SectionHead({ eyebrow, title, id, className = "" }) {
    return (
        <FadeUp className={`mb-14 md:mb-20 ${className}`} data-testid={id}>
            <p className="eyebrow mb-4">{eyebrow}</p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-5xl font-bold tracking-tight leading-[1.05] max-w-3xl">
                {title}
            </h2>
        </FadeUp>
    );
}
