"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 transition-all duration-500 ${scrolled
                    ? "bg-carbon-black/70 backdrop-blur-xl border-b border-valkyrie-lime/10"
                    : "bg-transparent"
                }`}
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
            {/* Logo */}
            <div className="flex items-center gap-3">
                <div className="flex flex-col leading-none">
                    <span className="font-orbitron text-[11px] tracking-[0.35em] text-ghost-white/90 font-semibold">
                        ASTON MARTIN
                    </span>
                    <span className="font-orbitron text-[8px] tracking-[0.55em] text-valkyrie-lime/70 font-medium mt-0.5">
                        VALKYRIE
                    </span>
                </div>
            </div>

            {/* Center — HUD decorative element */}
            <div className="hidden md:flex items-center gap-2 text-[10px] font-orbitron tracking-[0.3em] text-ghost-white/30">
                <div className="w-8 h-[1px] bg-valkyrie-lime/20" />
                <span>AMR-001</span>
                <div className="w-8 h-[1px] bg-valkyrie-lime/20" />
            </div>

            {/* Reserve CTA */}
            <motion.button
                className="relative font-orbitron text-[11px] tracking-[0.25em] font-semibold px-6 py-2.5 border border-valkyrie-lime/60 text-valkyrie-lime bg-valkyrie-lime/5 hover:bg-valkyrie-lime/15 transition-all duration-300 cursor-pointer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
            >
                <span className="relative z-10">RESERVE</span>
            </motion.button>
        </motion.nav>
    );
}
