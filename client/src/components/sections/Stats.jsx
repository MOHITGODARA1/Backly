import { Section, StatBlock } from "../ui";

function Stats() {
  const stats = [
    {
      value: "★",
      label: "GitHub Stars",
      description: "Growing weekly since launch",
    },
    {
      value: "+",
      label: "Contributors",
      description: "Open to first-time contributors",
    },
    {
      value: "5+",
      label: "Frameworks",
      description: "Go, Node, Python, and more",
    },
    {
      value: "3",
      label: "Languages",
      description: "Go, TypeScript, Python",
    },
  ];

  return (
    <Section id="stats" background="alt" padding="py-16 md:py-24 lg:py-32">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-accent font-medium mb-4">
          Project Status
        </p>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
          Early-stage, built in the open
        </h2>
        <p className="font-body text-lg text-muted leading-relaxed">
          Backly is pre-launch. These numbers reflect real project activity — not vanity metrics.
        </p>
      </div>

      <div className="bg-surface border-structural rounded-card shadow-card overflow-hidden">
        <div className="flex flex-col md:flex-row divide-y divide-hairline md:divide-y-0 md:divide-x">
          {stats.map((stat, _index) => (
            <StatBlock
              key={stat.label}
              value={stat.value}
              label={stat.label}
              description={stat.description}
            />
          ))}
        </div>
      </div>

      <p className="font-body text-sm text-muted text-center mt-8">
        Want to help? <a href="#contribute" className="text-accent hover:underline font-medium">Read the contribution guide</a>.
      </p>
    </Section>
  );
}

export default Stats;