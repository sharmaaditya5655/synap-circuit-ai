import { synapWorkflow, traditionalWorkflow } from "../data/site-data";
import SectionHeader from "./SectionHeader";

export default function WorkflowSection() {
  return (
    <section id="workflow" className="section-padding bg-[var(--bg-dark)]">
      <div className="container-custom">
        <SectionHeader
          eyebrow="Workflow Comparison"
          title="Traditional PCB development takes days. SynapCircuit aims to reduce it to minutes."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[28px] border border-[var(--border)] bg-[var(--card)] p-7">
            <h3 className="mb-5 text-xl font-black text-white">
              Traditional Workflow
            </h3>

            <div className="grid gap-3">
              {traditionalWorkflow.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-[var(--border)] bg-white/5 p-4 font-bold text-white"
                >
                  {item}
                </div>
              ))}
            </div>

            <p className="mt-5 font-black text-yellow-300">
              Takes days or weeks.
            </p>
          </div>

          <div className="rounded-[28px] border border-[var(--border)] bg-[var(--card)] p-7">
            <h3 className="mb-5 text-xl font-black text-white">
              SynapCircuit Workflow
            </h3>

            <div className="grid gap-3">
              {synapWorkflow.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-[var(--primary)]/25 bg-white/5 p-4 font-bold text-[var(--primary)]"
                >
                  {item}
                </div>
              ))}
            </div>

            <p className="mt-5 font-black text-[var(--primary)]">
              Designed to take minutes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}