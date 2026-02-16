"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import ValkyrieScrollCanvas from "@/components/ValkyrieScrollCanvas";
import ValkyrieExperience from "@/components/ValkyrieExperience";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <>
      <Navbar />

      {/* Master scroll container — 600vh tall */}
      <div ref={containerRef} className="relative" style={{ height: "600vh" }}>
        {/* Sticky viewport */}
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Canvas layer — image sequence background */}
          <ValkyrieScrollCanvas scrollYProgress={scrollYProgress} />

          {/* HUD overlay — text content */}
          <ValkyrieExperience scrollYProgress={scrollYProgress} />
        </div>
      </div>
    </>
  );
}
