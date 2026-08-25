import { Section } from "../ui";

const techStack = [
  { label: "Server", value: "Go" },
  { label: "Web", value: "React + Vite + Tailwind" },
  { label: "License", value: "Apache 2.0" },
];

function TechStack() {
  return (
    <Section id="tech-stack" background="alt" padding="py-12 md:py-16">
      <div className="bg-surface border-structural rounded-card shadow-card">
        <div className="grid grid-cols-3 divide-x divide-hairline">
          {techStack.map((item) => (
            <div
              key={item.label}
              className="px-6 py-8 text-center border-hairline border-r last:border-r-0"
            >
              <p className="font-mono text-xs uppercase tracking-widest text-muted mb-1">
                {item.label}
              </p>
              <p className="font-display text-lg font-medium text-foreground">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export default TechStack;