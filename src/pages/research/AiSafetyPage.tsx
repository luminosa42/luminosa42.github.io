import { ShieldCheck } from "lucide-react";
import InterestPageShell from "@/components/InterestPageShell";
import { researchSectionBackLink } from "@/data/researchTopics";

const AiSafetyPage = () => {
  return (
    <InterestPageShell
      icon={ShieldCheck}
      eyebrow="About Me"
      title="AI Safety"
      intro="Research directions for reliable, interpretable and human-aligned AI systems"
      accent="primary"
      backTo={researchSectionBackLink}
    >
      <p>
        AI safety is a growing area of my interest, with a focus on how technical systems can remain
        dependable, understandable, and useful in practice while supporting human oversight.
      </p>

      <h2 className="text-xl md:text-2xl font-semibold font-heading text-foreground pt-2">
        Areas of interest
      </h2>
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-xl border border-primary/25 bg-primary/5 p-5 space-y-2">
          <h3 className="font-semibold text-foreground">Reliability & Robustness</h3>
          <p>
            Measuring model failure modes, uncertainty, distribution shifts, and behaviour under
            adverse or unexpected inputs.
          </p>
        </section>
        <section className="rounded-xl border border-primary/25 bg-primary/5 p-5 space-y-2">
          <h3 className="font-semibold text-foreground">Interpretability</h3>
          <p>
            Developing methods that make model decisions, representations, and limitations easier
            for people to inspect and understand.
          </p>
        </section>
        <section className="rounded-xl border border-primary/25 bg-primary/5 p-5 space-y-2">
          <h3 className="font-semibold text-foreground">Human Alignment</h3>
          <p>
            Studying how AI systems can follow human intentions, support informed decision-making,
            and remain accountable to users and institutions.
          </p>
        </section>
        <section className="rounded-xl border border-primary/25 bg-primary/5 p-5 space-y-2">
          <h3 className="font-semibold text-foreground">Safe Research Workflows</h3>
          <p>
            Applying validation, monitoring, access controls, and human review to scientific and
            software workflows that use AI assistance.
          </p>
        </section>
      </div>

      <p className="text-sm border-l-2 border-primary/40 pl-4 italic text-muted-foreground/90">
        Projects, publications, and practical experiments in this area will be added as they develop.
      </p>
    </InterestPageShell>
  );
};

export default AiSafetyPage;
