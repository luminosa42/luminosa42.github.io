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
        An ongoing list of projects and research directions.
      </p>

      <h2 className="text-xl md:text-2xl font-semibold font-heading text-foreground pt-2">
        Mechanistic Interpretability
      </h2>
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-xl border border-primary/25 bg-primary/5 p-5 space-y-2">
          <h3 className="font-semibold text-foreground">Causal Intervention for Linear Probes</h3>
          <p>
            Testing whether a linear probe that can read deception from the model is also the direction the model uses to produce it.
            This is done by intervening on the model's activations during generation and comparing against random-direction controls.
            {" "}
            <a
              href="https://github.com/luminosa42/linear_deception"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-4 hover:opacity-80"
            >
              GitHub link
            </a>
            {" · "}
            <span
              aria-disabled="true"
              className="text-primary/60 underline underline-offset-4 decoration-dotted cursor-not-allowed"
            >
              Publication
            </span>{" "}
            <span className="text-muted-foreground/80">(to be updated)</span>
          </p>
        </section>
        <section className="rounded-xl border border-primary/25 bg-primary/5 p-5 space-y-2">
          <h3 className="font-semibold text-foreground">LLM Forecast</h3>
          <p>
            Developing statistical methods that forecast rare LLM behaviors, such as hallucinations, deception, and other misaligned outputs.
          </p>
          <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
            Ongoing project
          </span>
        </section>
        <section className="rounded-xl border border-primary/25 bg-primary/5 p-5 space-y-2">
          <h3 className="font-semibold text-foreground">Theoretical Alignment</h3>
          <p>
            Exploring theoretical frameworks for alignment, including formalizing the concept of human-aligned objectives,
            and developing algorithms that ensure AI systems adhere to these objectives.
          </p>
          <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
            Ongoing project
          </span>
        </section>
        <section className="rounded-xl border border-primary/25 bg-primary/5 p-5 space-y-2">
          <h3 className="font-semibold text-foreground">Miscellaneous</h3>
          <p>
            Other interests include AI control, evaluation of interpretability methods, and the intersection of AI safety with cybersecurity.
          </p>
        </section>
      </div>
    </InterestPageShell>
  );
};

export default AiSafetyPage;
