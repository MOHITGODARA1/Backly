import { useEffect, useState } from "react";
import GradientWaves from "../../components/GradientWaves";
import FoldText from "../../components/FoldText";


function Herosection() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <>
            <section className="relative flex min-h-0 flex-1 flex-col justify-center overflow-hidden bg-[#061E29] px-6 ">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');
                .font-display { font-family: 'Space Grotesk', sans-serif; }
                .font-mono { font-family: 'IBM Plex Mono', monospace; }
                @keyframes fadeUp {
                    from { opacity: 0; transform: translateY(14px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes blink {
                    0%, 45% { opacity: 1; }
                    50%, 95% { opacity: 0; }
                    100% { opacity: 1; }
                }
                .fade-up { animation: fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) both; }
                .cursor-blink { animation: blink 1.1s step-end infinite; }
                @media (prefers-reduced-motion: reduce) {
                    .fade-up, .cursor-blink { animation: none; }
                }
            `}</style>

            {/* GradientWaves Background */}
            <div className="pointer-events-none absolute inset-0">
                <GradientWaves
                    horizonColor="#5227FF"
                    waveColor="#FF9FFC"
                    crestColor="#FFFFFF"
                    speed={0.4}
                    amplitude={2.5}
                    waveScale={0.6}
                    waveRatio={0.9}
                    swell={35}
                    turbulence={20}
                    tilt={1.11}
                    zoom={1.0}
                    height={5.5}
                    fogDepth={15}
                    detail="medium"
                    brightness={1.0}
                    opacity={0.85}
                    mouseInteraction={true}
                    parallaxStrength={0.5}
                    grain={true}
                    grainIntensity={0.05}
                />
            </div>

            {/* Background Lines */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute left-[14%] top-0 h-full border-l border-dashed border-neutral-300/60" />
                <div className="absolute right-[15%] top-0 h-full border-l border-dashed border-neutral-300/60" />

                <div className="absolute left-0 top-[42%] h-px w-[27%] bg-neutral-300/60" />
                <div className="absolute right-0 top-[42%] h-px w-[27%] bg-neutral-300/60" />

                <div className="absolute left-[14%] top-[42%] h-24 w-24 rounded-br-[40px] border-b border-r border-neutral-300/60" />
                <div className="absolute right-[15%] top-[42%] h-24 w-24 rounded-bl-[40px] border-b border-l border-neutral-300/60" />
            </div>

            {/* Hero Content */}
            <div className="relative z-10 mx-auto max-w-5xl text-center mt-10">

                {mounted && (
                    <div
                        className="fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-[#25343F]/15 bg-white/70 px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.1em] text-[#25343F]/70 uppercase backdrop-blur-sm"
                        style={{ animationDelay: "0ms" }}
                    >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FA8112]" />
                        v1.0 &middot; Skills Library
                    </div>
                )}

                <h1 className={`font-display ${mounted ? "fade-up" : "opacity-0"}`} style={{ animationDelay: "80ms" }}>
                    <FoldText
                        text="AI Engineering Skills"
                        splitBy="char"
                        hinge="top"
                        trigger="mount"
                        duration={0.65}
                        stagger={0.045}
                        ease="power3.out"
                        perspective={700}
                        creaseShading={0.55}
                        fontSize="clamp(2rem, 10vw, 5rem)"
                        fontWeight={800}
                        color="#F3F4F4"
                    />
                </h1>

                <p
                    className={`mx-auto mt-7 max-w-2xl text-base leading-7 text-[#FA8112] md:text-lg `}
                    style={{ animationDelay: "160ms" }}
                >
                    Give your AI coding agents the skills they need to build{" "}
                        <span className="text-[#FAF3E1] font-medium">cleaner</span>,{" "}
                        <span className="text-[#FAF3E1] font-medium">safer</span>, and{" "}
                    <span className="text-[#FAF3E1] font-medium">production-ready</span> software.
                </p>

                {/* Buttons */}
                <div
                    className={`mt-9 flex items-center justify-center gap-3 ${mounted ? "fade-up" : "opacity-0"}`}
                    style={{ animationDelay: "240ms" }}
                >
                    <button className="rounded-full bg-[#F3F4F4] px-27 py-4 text-sm font-medium text-[#061E29] transition-all duration-200  hover:-translate-y-0.5   ">
                        Get Started
                    </button>

                    
                </div>
            </div>

            {/* Floating Left Card */}
            <div className="absolute left-[7%] top-[48%] hidden w-52 -translate-y-1/2 rounded-2xl border border-[#25343F]/10 bg-white p-4 shadow-[0_15px_45px_rgba(37,52,63,0.1)] transition-transform duration-300 hover:-translate-y-[calc(50%+4px)] lg:block">
                <div className="mb-3 font-mono text-[11px] font-medium tracking-wide text-neutral-400 uppercase">
                    Code Quality
                </div>

                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <span className="text-xs text-neutral-500">Before</span>
                        <span className="font-mono text-xs text-neutral-400">42%</span>
                    </div>

                    <div className="h-1.5 rounded-full bg-neutral-100">
                        <div className="h-full w-[42%] rounded-full bg-neutral-300" />
                    </div>

                    <div className="flex items-center justify-between">
                        <span className="text-xs text-neutral-500">With Skills</span>
                        <span className="font-mono text-xs font-semibold text-[#25343F]">94%</span>
                    </div>

                    <div className="h-1.5 rounded-full bg-neutral-100">
                        <div className="h-full w-[94%] rounded-full bg-[#FA8112]" />
                    </div>
                </div>
            </div>

            {/* Floating Right Card */}
            <div className="absolute right-[7%] top-[45%] hidden w-52 -translate-y-1/2 rounded-2xl border border-[#25343F]/10 bg-white p-5 shadow-[0_15px_45px_rgba(37,52,63,0.1)] transition-transform duration-300 hover:-translate-y-[calc(50%+4px)] lg:block">
                <div className="mb-4 flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25343F] text-xs text-white">
                        ✓
                    </div>
                    <span className="text-xs font-medium text-[#25343F]">Production Ready</span>
                </div>

                <div className="space-y-2 font-mono text-xs text-neutral-500">
                    <div className="flex justify-between">
                        <span>Security</span>
                        <span className="text-[#25343F] font-medium">Passed</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Testing</span>
                        <span className="text-[#25343F] font-medium">Passed</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Quality</span>
                        <span className="text-[#25343F] font-medium">Passed</span>
                    </div>
                </div>
            </div>

            {/* Center Skill Network */}
            <div className="relative z-10 mx-auto mt-8 flex max-w-4xl items-center justify-center">

                {/* Connecting Lines */}
                <div className="absolute left-0 right-0 top-1/2 h-px bg-neutral-300/60" />
                <div className="absolute left-[15%] top-1/2 h-24 w-px bg-neutral-300/60" />
                <div className="absolute right-[15%] top-1/2 h-24 w-px bg-neutral-300/60" />

                {/* Left Skill */}
               

                

                {/* Right Skill */}
                
            </div>

           

            {/* Bottom Fade */}
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#061E29] to-transparent" />
            </section>

        </>
    );
}

export default Herosection;