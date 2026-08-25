import { Section } from "../ui";

const agents = [
  {
    name: "Cursor",
    description: "AI code editor",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
      </svg>
    ),
  },
  {
    name: "Claude Code",
    description: "Anthropic's coding agent",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
      </svg>
    ),
  },
  {
    name: "Codex",
    description: "OpenAI's coding agent",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
      </svg>
    ),
  },
  {
    name: "Gemini CLI",
    description: "Google's coding agent",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
      </svg>
    ),
  },
  {
    name: "Any Skills-compatible agent",
    description: "Open protocol",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 12h20" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 2v20" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

function TrustedBy() {
  return (
    <Section id="trusted-by" background="default" padding="py-16 md:py-24 lg:py-32">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <p className="font-mono text-xs uppercase tracking-widest text-accent font-medium mb-4">
          Compatibility
        </p>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
          Works with your agent
        </h2>
        <p className="font-body text-lg text-muted leading-relaxed">
          Backly uses the open Skills protocol. Any agent that supports skills can use it — no vendor lock-in.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
        {agents.map((agent) => (
          <article
            key={agent.name}
            className="bg-surface border-structural rounded-card shadow-card-sm p-5 hover-lift transition-snappy group"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-background border-hairline rounded-sm flex items-center justify-center shrink-0 text-foreground group-hover:text-accent group-hover:border-accent transition-colors">
                {agent.icon}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display text-base font-semibold text-foreground mb-1">
                  {agent.name}
                </h3>
                <p className="font-body text-sm text-muted leading-relaxed">
                  {agent.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export default TrustedBy;