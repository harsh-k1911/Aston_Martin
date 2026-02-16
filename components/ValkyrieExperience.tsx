"use client";

import {
    AnimatePresence,
    motion,
    MotionValue,
    useMotionValueEvent,
} from "framer-motion";
import { useState } from "react";
import { phase1, phase2, phase3 } from "@/data/carData";

interface ValkyrieExperienceProps {
    scrollYProgress: MotionValue<number>;
}

// ─── Animation variants ──────────────────────────────
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
    exit: {
        opacity: 0,
        transition: { staggerChildren: 0.05, staggerDirection: -1, duration: 0.3 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
    exit: {
        opacity: 0,
        y: -20,
        filter: "blur(6px)",
        transition: { duration: 0.35 },
    },
};

const lineVariants = {
    hidden: { scaleX: 0 },
    visible: {
        scaleX: 1,
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
    exit: { scaleX: 0, transition: { duration: 0.3 } },
};

// ─── Phase 1: Intro ──────────────────────────────────
function PhaseIntro() {
    return (
        <motion.div
            key="phase-1"
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
        >
            {/* Decorative top line */}
            <motion.div
                className="w-24 h-[1px] bg-valkyrie-lime/50 origin-center mb-6"
                variants={lineVariants}
            />

            {/* Title */}
            <motion.h1
                className="font-orbitron text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-[0.15em] text-ghost-white"
                variants={itemVariants}
            >
                {phase1.title}
            </motion.h1>

            <motion.h2
                className="font-orbitron text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-light tracking-[0.3em] text-valkyrie-lime glow-lime mt-2"
                variants={itemVariants}
            >
                {phase1.subtitle}
            </motion.h2>

            {/* Tagline */}
            <motion.p
                className="font-rajdhani text-sm sm:text-base md:text-lg tracking-[0.4em] text-ghost-white/50 mt-6 uppercase"
                variants={itemVariants}
            >
                {phase1.tagline}
            </motion.p>

            {/* Decorative separator */}
            <motion.div
                className="w-40 h-[1px] bg-gradient-to-r from-transparent via-valkyrie-lime/40 to-transparent mt-8 origin-center"
                variants={lineVariants}
            />

            {/* Price */}
            <motion.div className="mt-8 flex flex-col items-center" variants={itemVariants}>
                <span className="font-orbitron text-[10px] tracking-[0.5em] text-ghost-white/30 mb-1">
                    STARTING FROM
                </span>
                <span className="font-orbitron text-2xl md:text-4xl font-semibold text-ghost-white tracking-wider">
                    {phase1.price}
                </span>
            </motion.div>

            {/* CTA Button */}
            <motion.button
                className="relative mt-10 font-orbitron text-xs sm:text-sm tracking-[0.3em] font-semibold px-10 py-4 border border-valkyrie-lime text-carbon-black bg-valkyrie-lime hover:bg-valkyrie-lime/90 transition-colors duration-300 pulse-ring cursor-pointer"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                {phase1.cta.toUpperCase()}
            </motion.button>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-12 flex flex-col items-center gap-2"
                variants={itemVariants}
            >
                <span className="font-rajdhani text-[10px] tracking-[0.5em] text-ghost-white/30 uppercase">
                    Scroll to explore
                </span>
                <motion.div
                    className="w-[1px] h-8 bg-valkyrie-lime/40"
                    animate={{ scaleY: [0.3, 1, 0.3], opacity: [0.3, 0.8, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
            </motion.div>
        </motion.div>
    );
}

// ─── Phase 2: Aerodynamics ───────────────────────────
function PhaseAero() {
    return (
        <motion.div
            key="phase-2"
            className="absolute inset-0 flex items-center px-6 md:px-16 lg:px-24"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
        >
            <div className="max-w-2xl">
                {/* Section label */}
                <motion.div
                    className="flex items-center gap-3 mb-4"
                    variants={itemVariants}
                >
                    <div className="w-2 h-2 bg-valkyrie-lime" />
                    <span className="font-orbitron text-[10px] tracking-[0.5em] text-valkyrie-lime/70">
                        SECTION 02 / 03
                    </span>
                </motion.div>

                {/* Title */}
                <motion.h2
                    className="font-orbitron text-4xl sm:text-5xl md:text-6xl font-bold tracking-[0.1em] text-ghost-white mb-2"
                    variants={itemVariants}
                >
                    {phase2.title}
                </motion.h2>

                <motion.h3
                    className="font-rajdhani text-lg md:text-xl tracking-[0.2em] text-valkyrie-lime/80 font-light mb-6"
                    variants={itemVariants}
                >
                    {phase2.subtitle}
                </motion.h3>

                {/* Separator */}
                <motion.div
                    className="w-full h-[1px] bg-gradient-to-r from-valkyrie-lime/40 to-transparent origin-left mb-6"
                    variants={lineVariants}
                />

                {/* Description inside HUD bracket */}
                <motion.div
                    className="hud-bracket p-4 mb-8"
                    variants={itemVariants}
                >
                    <p className="font-rajdhani text-base md:text-lg text-ghost-white/70 leading-relaxed tracking-wide">
                        {phase2.description}
                    </p>
                </motion.div>

                {/* Stat Bars */}
                <div className="space-y-4">
                    {phase2.stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            className="group"
                            variants={itemVariants}
                            custom={i}
                        >
                            <div className="flex justify-between items-baseline mb-1.5">
                                <span className="font-orbitron text-[11px] tracking-[0.2em] text-ghost-white/60 group-hover:text-ghost-white/90 transition-colors">
                                    {stat.label}
                                </span>
                                <span className="font-orbitron text-sm font-semibold text-valkyrie-lime tracking-wider">
                                    {stat.value}
                                </span>
                            </div>
                            <div className="w-full h-[3px] bg-ghost-white/10 overflow-hidden">
                                <motion.div
                                    className="h-full bg-gradient-to-r from-valkyrie-lime to-valkyrie-lime/50"
                                    initial={{ scaleX: 0 }}
                                    animate={{ scaleX: stat.bar / 100 }}
                                    transition={{
                                        duration: 1.2,
                                        delay: 0.3 + i * 0.15,
                                        ease: [0.16, 1, 0.3, 1],
                                    }}
                                    style={{ transformOrigin: "left" }}
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}

// ─── Phase 3: Engine Specs ───────────────────────────
function PhaseEngine() {
    return (
        <motion.div
            key="phase-3"
            className="absolute inset-0 flex items-center justify-end px-6 md:px-16 lg:px-24"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
        >
            <div className="max-w-2xl w-full">
                {/* Section label */}
                <motion.div
                    className="flex items-center gap-3 mb-4"
                    variants={itemVariants}
                >
                    <div className="w-2 h-2 bg-valkyrie-lime" />
                    <span className="font-orbitron text-[10px] tracking-[0.5em] text-valkyrie-lime/70">
                        SECTION 03 / 03
                    </span>
                </motion.div>

                {/* Title */}
                <motion.h2
                    className="font-orbitron text-4xl sm:text-5xl md:text-6xl font-bold tracking-[0.1em] text-ghost-white mb-2"
                    variants={itemVariants}
                >
                    {phase3.title}
                </motion.h2>

                <motion.h3
                    className="font-rajdhani text-lg md:text-xl tracking-[0.2em] text-valkyrie-lime/80 font-light mb-6"
                    variants={itemVariants}
                >
                    {phase3.subtitle}
                </motion.h3>

                {/* Separator */}
                <motion.div
                    className="w-full h-[1px] bg-gradient-to-r from-valkyrie-lime/40 to-transparent origin-left mb-8"
                    variants={lineVariants}
                />

                {/* Specs Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                    {phase3.specs.map((spec, i) => (
                        <motion.div
                            key={spec.label}
                            className="hud-bracket p-4 bg-carbon-black/40 backdrop-blur-sm border border-ghost-white/5 hover:border-valkyrie-lime/30 transition-colors duration-300 group"
                            variants={itemVariants}
                            custom={i}
                            whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
                        >
                            <span className="font-rajdhani text-[10px] tracking-[0.3em] text-ghost-white/40 uppercase block mb-2 group-hover:text-ghost-white/60 transition-colors">
                                {spec.label}
                            </span>
                            <span className="font-orbitron text-2xl md:text-3xl font-bold text-ghost-white block leading-none glow-lime">
                                {spec.value}
                            </span>
                            {spec.unit && (
                                <span className="font-orbitron text-xs tracking-[0.2em] text-valkyrie-lime/70 mt-1 block">
                                    {spec.unit}
                                </span>
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* Bottom decorative */}
                <motion.div
                    className="flex items-center gap-4 mt-8"
                    variants={itemVariants}
                >
                    <div className="w-12 h-[1px] bg-valkyrie-lime/30" />
                    <span className="font-orbitron text-[9px] tracking-[0.4em] text-ghost-white/25">
                        COSWORTH × ASTON MARTIN × RIMAC
                    </span>
                </motion.div>
            </div>
        </motion.div>
    );
}

// ─── Main HUD Component ──────────────────────────────
export default function ValkyrieExperience({
    scrollYProgress,
}: ValkyrieExperienceProps) {
    const [currentPhase, setCurrentPhase] = useState(1);

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (latest < 0.33) {
            setCurrentPhase(1);
        } else if (latest < 0.66) {
            setCurrentPhase(2);
        } else {
            setCurrentPhase(3);
        }
    });

    return (
        <div className="absolute inset-0 z-10 hud-scanline">
            {/* Vignette overlay for depth */}
            <div
                className="absolute inset-0 pointer-events-none z-0"
                style={{
                    background:
                        "radial-gradient(ellipse at center, transparent 30%, rgba(10,10,10,0.7) 100%)",
                }}
            />

            {/* Bottom gradient for text readability */}
            <div
                className="absolute bottom-0 left-0 right-0 h-1/3 pointer-events-none z-0"
                style={{
                    background:
                        "linear-gradient(to top, rgba(10,10,10,0.6), transparent)",
                }}
            />

            {/* Phase content */}
            <AnimatePresence mode="wait">
                {currentPhase === 1 && <PhaseIntro />}
                {currentPhase === 2 && <PhaseAero />}
                {currentPhase === 3 && <PhaseEngine />}
            </AnimatePresence>
        </div>
    );
}
