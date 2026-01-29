import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "How I Work",
  description:
    "A four-step framework for discovery, strategy, implementation, and optimization led by Carlos Franco."
};

export default function HowIWorkPage() {
  return (
    <div>
      <section className="section-padding">
        <div className="mx-auto w-full max-w-6xl space-y-8">
          <SectionHeading
            title="How I Work"
            subtitle="A transparent process built to keep every project aligned, efficient, and outcome-driven."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            {siteConfig.process.map((step, index) => (
              <div key={step.title} className="card">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky">
                  Step {index + 1}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-midnight">{step.title}</h3>
                <p className="mt-3 text-sm text-steel">{step.description}</p>
                <div className="mt-4 rounded-xl bg-sand px-4 py-3 text-xs text-steel">
                  Deliverables include documentation, timeline updates, and a shared action plan.
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
