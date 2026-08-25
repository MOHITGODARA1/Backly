import { Section } from "../ui";

const workflowSteps = [
  {
    number: "01",
    title: "Understand repo",
    description: "Map the codebase structure, dependencies, and conventions.",
  },
  {
    number: "02",
    title: "Detect stack",
    description: "Identify language, framework, database, and infrastructure.",
  },
  {
    number: "03",
    title: "Analyze architecture",
    description: "Evaluate layering, coupling, boundaries, and data flow.",
  },
  {
    number: "04",
    title: "Identify issues",
    description: "Find security gaps, performance bottlenecks, and code smells.",
  },
  {
    number: "05",
    title: "Prioritize",
    description: "Rank findings by risk, impact, and effort to fix.",
  },
  {
    number: "06",
    title: "Explain",
    description: "Communicate findings with context — not just a list.",
  },
  {
    number: "07",
    title: "Implement",
    description: "Apply fixes following project conventions and patterns.",
  },
  {
    number: "08",
    title: "Test, lint, build",
    description: "Verify changes pass the project's quality gates.",
  },
  {
    number: "09",
    title: "Re-check",
    description: "Confirm fixes resolve the original issues without regressions.",
  },
  {
    number: "10",
    title: "Report",
    description: "Deliver a concise summary of changes and remaining risks.",
  },
];

function WhatWeDo() {
  return (
    <Section id="what-we-do" background="alt" padding="py-16 md:py-24 lg:py-32">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <p className="font-mono text-xs uppercase tracking-widest text-accent font-medium mb-4">
          Project Overview
        </p>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
          What Backly is — and isn't
        </h2>
        <div className="text-left space-y-4 font-body text-lg text-muted">
          <p>
            <strong className="text-foreground">Backly is</strong> an AI backend engineering <strong>skill</strong> for coding agents (Cursor, Claude Code, Codex, etc.), not an agent itself.
          </p>
          <p>
            <strong className="text-foreground">Backly is not</strong> a backend framework, a code generator, or a finished production tool — it's early-stage and openly says so.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {workflowSteps.map((step) => (
          <article
            key={step.number}
            className="bg-surface border-structural rounded-card shadow-card-sm p-5 hover-lift transition-snappy group"
          >
            <div className="flex items-start gap-3">
              <span className="font-mono text-xl font-bold text-accent shrink-0 group-hover:scale-110 transition-transform">
                {step.number}
              </span>
              <div className="flex-1 min-w-0">
                <h3 className="font-display text-base font-semibold text-foreground mb-1">
                  {step.title}
                </h3>
                <p className="font-body text-sm text-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export default WhatWeDo;