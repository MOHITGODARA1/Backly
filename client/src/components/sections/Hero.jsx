import { Button, Terminal } from "../ui";

const HERO_COMMAND = "npx skills add backly";

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-background pt-16" id="hero">
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-16 md:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent font-medium mb-6">
              AI BACKEND ENGINEERING SKILL
            </p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-[1.05] tracking-tight mb-6 text-balance">
              Backly gives your AI backend expertise.
            </h1>
            <p className="font-body text-lg md:text-xl text-muted leading-relaxed mb-8 max-w-xl">
              Backly is an open-source skill that teaches coding agents how to analyze, improve, and verify real backend code — security, performance, architecture, and API design — instead of generating generic backend boilerplate.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-12">
              <Button size="lg" variant="primary" asChild>
                <a href="#docs">Read the docs</a>
              </Button>
              <Terminal
                command={HERO_COMMAND}
                typingSpeed={25}
                startDelay={800}
                className="w-full sm:w-auto min-w-[280px]"
              />
            </div>

            <p className="font-body text-sm text-muted">
              Works with Cursor, Claude Code, Codex, Gemini CLI, and any agent that supports the Skills protocol.
            </p>
          </div>

          <div className="relative">
            <FlowDiagram />
          </div>
        </div>
      </div>
    </section>
  );
}

function FlowDiagram() {
  const steps = [
    { label: "Developer", sub: "writes intent" },
    { label: "AI Coding Agent", sub: "receives task" },
    { label: "Backly Skill", sub: "provides expertise" },
    { label: "Existing Backend", sub: "gets improved" },
  ];

  return (
    <div className="bg-surface border-structural rounded-card shadow-card p-6 md:p-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_98%,#D8D5CF_98%)] bg-[size:24px_100%] pointer-events-none opacity-30" />

      <div className="relative flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
        {steps.map((step, index) => (
          <div
            key={step.label}
            className="relative flex flex-col items-center z-10 flex-1"
          >
            <div className="w-16 h-16 md:w-20 md:h-20 bg-background border-structural rounded-card flex items-center justify-center mb-3 shadow-card-sm">
              {index === 0 && (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-foreground">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              {index === 1 && (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent">
                  <rect x="9" y="9" width="6" height="6" rx="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M9 12h6M12 9v6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              {index === 2 && (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-foreground">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 17l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              {index === 3 && (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted">
                  <rect x="2" y="3" width="20" height="14" rx="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M8 21h8M12 17v4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
            <div className="text-center w-full px-2">
              <p className="font-mono text-xs uppercase tracking-widest text-foreground font-medium">
                {step.label}
              </p>
              <p className="font-body text-xs text-muted mt-0.5">{step.sub}</p>
            </div>

            {index < steps.length - 1 && (
              <div className="hidden md:block absolute top-[38px] left-full right-0 h-px bg-hairline z-0" />
            )}
            {index < steps.length - 1 && (
              <div className="md:hidden absolute bottom-[-16px] left-[50%] w-px h-8 bg-hairline z-0 -translate-x-1/2" />
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-hairline">
        <p className="font-body text-sm text-muted text-center">
          Your agent gains backend engineering judgment — not just code generation.
        </p>
      </div>
    </div>
  );
}

export default Hero;