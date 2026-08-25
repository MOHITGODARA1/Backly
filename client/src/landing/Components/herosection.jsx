import { useEffect, useState } from "react";
import { Button, Card } from "../../components/ui";

function Herosection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-paper px-6 pt-20 pb-20">
      <style jsx>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes bounceSlow {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-15px) rotate(-2deg); }
        }
        @keyframes wiggle {
          0%, 100% { transform: rotate(-1deg); }
          50% { transform: rotate(1deg); }
        }
        .fade-up {
          animation: fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .fade-up { animation: none; opacity: 1; transform: none; }
        }
      `}</style>

      {/* Background decorative elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Dashed lines */}
        <div className="absolute left-[15%] top-0 h-full border-l border-dashed border-fg/10" />
        <div className="absolute right-[15%] top-0 h-full border-l border-dashed border-fg/10" />
        <div className="absolute left-0 top-[40%] h-px w-[25%] border-t border-dashed border-fg/10" />
        <div className="absolute right-0 top-[40%] h-px w-[25%] border-t border-dashed border-fg/10" />

        {/* Corner marks */}
        <div className="absolute left-[15%] top-[40%] h-20 w-20 rounded-br-[40px] border-b-2 border-r-2 border-fg/10" />
        <div className="absolute right-[15%] top-[40%] h-20 w-20 rounded-bl-[40px] border-b-2 border-l-2 border-fg/10" />

        {/* Bouncing decorative circle - desktop only */}
        <div className="hidden md:block absolute right-[8%] top-[20%] w-16 h-16 wobbly border-2 border-dashed border-accent/50 animate-bounceSlow" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 wobbly-sm border-wobbly border-fg/30 bg-card px-4 py-1.5 font-body text-xs tracking-wide text-fg/70 uppercase shadow-hard ${mounted ? "fade-up" : "opacity-0"}`}
          style={{ animationDelay: "0ms" }}
        >
          <span className="w-2 h-2 rounded-full bg-accent animate-bounceSlow" style={{ animationDuration: "1s" }} />
          v1.0 · Skills Library
        </div>

        {/* Headline */}
        <h1
          className={`font-heading text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight text-fg mb-6 ${mounted ? "fade-up" : "opacity-0"}`}
          style={{ animationDelay: "80ms" }}
        >
          AI Engineering<span className="text-accent"> Skills</span>{" "}
          <span className="inline-block animate-wiggle">!</span>
        </h1>

        {/* Subheadline */}
        <p
          className={`mx-auto max-w-2xl text-lg md:text-xl leading-relaxed text-fg/80 mb-10 ${mounted ? "fade-up" : "opacity-0"}`}
          style={{ animationDelay: "160ms" }}
        >
          Give your AI coding agents the skills they need to build{" "}
          <span className="font-heading text-fg">cleaner</span>,{" "}
          <span className="font-heading text-fg">safer</span>, and{" "}
          <span className="font-heading text-fg">production-ready</span> software.
        </p>

        {/* Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 ${mounted ? "fade-up" : "opacity-0"}`}
          style={{ animationDelay: "240ms" }}
        >
          <Button size="lg" variant="primary" className="w-full sm:w-auto">
            Get Started
          </Button>
          <Button size="lg" variant="secondary" className="w-full sm:w-auto">
            View Docs
          </Button>
        </div>

        {/* Feature cards row */}
        <div
          className={`mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 ${mounted ? "fade-up" : "opacity-0"}`}
          style={{ animationDelay: "320ms" }}
        >
          <Card variant="postit" decoration="tape" className="-rotate-1 hover:rotate-0 transition-transform duration-100">
            <div className="font-heading text-sm text-fg/60 uppercase tracking-wider mb-2">Code Quality</div>
            <div className="space-y-3 font-body text-sm">
              <div className="flex justify-between">
                <span className="text-fg/50">Before</span>
                <span className="font-heading text-fg">42%</span>
              </div>
              <div className="h-2 bg-muted wobbly-sm overflow-hidden">
                <div className="h-full w-[42%] bg-fg/30 wobbly-sm" />
              </div>
              <div className="flex justify-between">
                <span className="text-fg/50">With Skills</span>
                <span className="font-heading text-accent">94%</span>
              </div>
              <div className="h-2 bg-muted wobbly-sm overflow-hidden">
                <div className="h-full w-[94%] bg-accent wobbly-sm" />
              </div>
            </div>
          </Card>

          <Card decoration="tack" className="rotate-1 hover:-rotate-0 transition-transform duration-100">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 wobbly border-wobbly border-fg bg-card flex items-center justify-center shadow-hard-sm">
                <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="font-heading text-sm text-fg">Production Ready</span>
            </div>
            <div className="space-y-2 font-body text-sm text-fg/70">
              <div className="flex justify-between"><span>Security</span><span className="font-heading text-accent">Passed</span></div>
              <div className="flex justify-between"><span>Testing</span><span className="font-heading text-accent">Passed</span></div>
              <div className="flex justify-between"><span>Quality</span><span className="font-heading text-accent">Passed</span></div>
            </div>
          </Card>

          <Card variant="default" className="-rotate-1 hover:rotate-0 transition-transform duration-100">
            <div className="font-heading text-sm text-fg/60 uppercase tracking-wider mb-2">Trusted By</div>
            <div className="flex items-center justify-center gap-3 -space-x-3">
              {["Team A", "Team B", "Team C", "Team D"].map((team, _i) => (
                <div key={team} className="w-10 h-10 wobbly border-2 border-bg bg-card flex items-center justify-center font-body text-xs font-medium text-fg/70 shadow-hard-sm relative z-[calc(10-${_i})]">
                  {team.split(" ")[1]}
                </div>
              ))}
              <div className="w-10 h-10 wobbly border-2 border-dashed border-fg/30 bg-card/50 flex items-center justify-center font-body text-xs text-fg/40">+12</div>
            </div>
          </Card>
        </div>

        {/* Hand-drawn arrow pointing to CTA - desktop only */}
        <div className="hidden md:block absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounceSlow" style={{ animationDuration: "2s" }}>
          <svg width="60" height="80" viewBox="0 0 60 80" fill="none" className="text-accent/60">
            <path
              d="M30 5 Q25 20 30 40 Q35 60 30 75"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeDasharray="8,6"
              strokeLinecap="round"
              fill="none"
            />
            <polygon points="30,75 25,65 35,65" fill="currentColor" />
          </svg>
        </div>
      </div>
    </section>
  );
}

export default Herosection;