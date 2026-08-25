import { Section, Card } from "../ui";

const engineeringAreas = [
  {
    index: "01",
    label: "Security",
    description: "Auth gaps, injection risks, secrets exposure, missing rate limits, broken access control.",
  },
  {
    index: "02",
    label: "Performance",
    description: "N+1 queries, missing indexes, inefficient algorithms, unbounded allocations, cache strategy.",
  },
  {
    index: "03",
    label: "Code Quality",
    description: "Dead code, duplicated logic, inconsistent error handling, tight coupling, unclear ownership.",
  },
  {
    index: "04",
    label: "Architecture",
    description: "Layer violations, circular dependencies, missing boundaries, god modules, migration paths.",
  },
  {
    index: "05",
    label: "API Design",
    description: "Inconsistent contracts, over-fetching, versioning strategy, error semantics, pagination.",
  },
  {
    index: "06",
    label: "Database",
    description: "Schema design, migration safety, query patterns, connection pooling, transaction boundaries.",
  },
  {
    index: "07",
    label: "Testing",
    description: "Missing coverage, flaky tests, test pyramid balance, contract testing, property-based testing.",
  },
  {
    index: "08",
    label: "Production Readiness",
    description: "Observability, graceful degradation, deployment safety, rollback strategy, capacity planning.",
  },
];

function EngineeringAreas() {
  return (
    <Section id="engineering-areas" background="default" padding="py-16 md:py-24 lg:py-32">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <p className="font-mono text-xs uppercase tracking-widest text-accent font-medium mb-4">
          What It Improves
        </p>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
          Eight core engineering areas
        </h2>
        <p className="font-body text-lg text-muted leading-relaxed">
          Backly focuses on the dimensions that separate working code from production-grade backends.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {engineeringAreas.map((area) => (
          <Card
            key={area.index}
            hover
            className="relative overflow-hidden"
          >
            <span className="absolute top-4 right-4 font-mono text-4xl font-bold text-accent/10">
              {area.index}
            </span>
            <div className="relative z-10">
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                {area.label}
              </h3>
              <p className="font-body text-sm text-muted leading-relaxed">
                {area.description}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export default EngineeringAreas;