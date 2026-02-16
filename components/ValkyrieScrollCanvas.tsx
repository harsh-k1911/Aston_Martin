"use client";

import { MotionValue, useMotionValueEvent } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";

interface ValkyrieScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
}

const TOTAL_FRAMES = 181;
const IMAGE_PATH = "/images/valkyrie-sequence/frame-";

function getFrameSrc(index: number): string {
    const padded = String(index + 1).padStart(3, "0");
    return `${IMAGE_PATH}${padded}.jpg`;
}

export default function ValkyrieScrollCanvas({
    scrollYProgress,
}: ValkyrieScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const currentFrameRef = useRef(0);
    const rafRef = useRef<number>(0);
    const loadedCountRef = useRef(0);

    // ─── Draw frame with object-fit: contain logic ───
    const drawFrame = useCallback((frameIndex: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = imagesRef.current[frameIndex];
        if (!img || !img.complete || img.naturalWidth === 0) return;

        const dpr = window.devicePixelRatio || 1;
        const displayW = canvas.clientWidth;
        const displayH = canvas.clientHeight;

        // Only resize canvas buffer if needed
        if (canvas.width !== displayW * dpr || canvas.height !== displayH * dpr) {
            canvas.width = displayW * dpr;
            canvas.height = displayH * dpr;
            ctx.scale(dpr, dpr);
        }

        ctx.clearRect(0, 0, displayW, displayH);

        // object-fit: cover logic — fill viewport, crop excess
        const imgRatio = img.naturalWidth / img.naturalHeight;
        const canvasRatio = displayW / displayH;

        let drawW: number, drawH: number, drawX: number, drawY: number;

        if (imgRatio > canvasRatio) {
            // Image is wider — fit height, crop width
            drawH = displayH;
            drawW = displayH * imgRatio;
            drawX = (displayW - drawW) / 2;
            drawY = 0;
        } else {
            // Image is taller — fit width, crop height
            drawW = displayW;
            drawH = displayW / imgRatio;
            drawX = 0;
            drawY = (displayH - drawH) / 2;
        }

        ctx.drawImage(img, drawX, drawY, drawW, drawH);
    }, []);

    // ─── Preload all frames ───
    useEffect(() => {
        const images: HTMLImageElement[] = [];

        for (let i = 0; i < TOTAL_FRAMES; i++) {
            const img = new Image();
            img.src = getFrameSrc(i);
            img.onload = () => {
                loadedCountRef.current++;
                // Draw first frame when it loads
                if (i === 0) {
                    drawFrame(0);
                }
            };
            images.push(img);
        }

        imagesRef.current = images;

        return () => {
            // Cleanup
            images.forEach((img) => {
                img.onload = null;
            });
        };
    }, [drawFrame]);

    // ─── Handle resize ───
    useEffect(() => {
        const handleResize = () => {
            drawFrame(currentFrameRef.current);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [drawFrame]);

    // ─── Map scroll progress to frame index ───
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const newFrame = Math.min(
            Math.floor(latest * (TOTAL_FRAMES - 1)),
            TOTAL_FRAMES - 1
        );

        if (newFrame !== currentFrameRef.current) {
            currentFrameRef.current = newFrame;

            if (rafRef.current) {
                cancelAnimationFrame(rafRef.current);
            }

            rafRef.current = requestAnimationFrame(() => {
                drawFrame(newFrame);
            });
        }
    });

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
            style={{ display: "block" }}
        />
    );
}
