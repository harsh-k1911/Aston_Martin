// ─── Types ───────────────────────────────────────────
export interface HudPhase {
    id: number;
    scrollRange: [number, number]; // [start, end] as 0–1
    title: string;
    subtitle?: string;
}

export interface IntroPhase extends HudPhase {
    price: string;
    cta: string;
    tagline: string;
}

export interface AeroPhase extends HudPhase {
    description: string;
    stats: { label: string; value: string; bar: number }[];
}

export interface EnginePhase extends HudPhase {
    specs: { label: string; value: string; unit?: string }[];
}

// ─── Phase Data ──────────────────────────────────────

export const phase1: IntroPhase = {
    id: 1,
    scrollRange: [0, 0.33],
    title: "ASTON MARTIN",
    subtitle: "VALKYRIE",
    price: "$3,500,000",
    cta: "Reserve Order",
    tagline: "Beyond the limit of imagination",
};

export const phase2: AeroPhase = {
    id: 2,
    scrollRange: [0.33, 0.66],
    title: "AERODYNAMICS",
    subtitle: "Form Follows Airflow",
    description:
        "Designed by Adrian Newey. The body is 100% carbon fiber, shaped entirely by airflow for extreme downforce.",
    stats: [
        { label: "Downforce", value: "1,800 kg", bar: 92 },
        { label: "Drag Coefficient", value: "0.34 Cd", bar: 34 },
        { label: "Carbon Fiber", value: "100%", bar: 100 },
        { label: "Ground Effect", value: "Active", bar: 88 },
    ],
};

export const phase3: EnginePhase = {
    id: 3,
    scrollRange: [0.66, 1],
    title: "THE HEART",
    subtitle: "Cosworth V12 Hybrid",
    specs: [
        { label: "Engine", value: "6.5L", unit: "V12 Hybrid" },
        { label: "Power", value: "1,160", unit: "HP" },
        { label: "Redline", value: "11,000", unit: "RPM" },
        { label: "Weight", value: "1,030", unit: "KG" },
        { label: "0-60 MPH", value: "2.5", unit: "SEC" },
        { label: "Top Speed", value: "250", unit: "MPH" },
    ],
};

export const allPhases = [phase1, phase2, phase3] as const;
