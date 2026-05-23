import { steps } from "../data/site-data";
import SectionHeader from "./SectionHeader";

export default function HowItWorksSection() {
  return (
    <section id="how" className="section-padding bg-[var(--bg-dark)]">
      <div className="container-custom">
        <SectionHeader
          eyebrow="How SynapCircuit Works"
          title="From prompt to PCB-ready outputs."
          description="SynapCircuit follows a clean engineering flow: it understands your prompt, reasons about electronics, builds circuit architecture, validates the design, and prepares outputs."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6"
            >
              <div className="mb-5 grid h-10 w-10 place-items-center rounded-xl border border-[var(--primary)]/25 bg-[var(--primary)]/15 font-black text-[var(--primary)]">
                {step.number}
              </div>

              <h3 className="font-black text-white">{step.title}</h3>

              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}