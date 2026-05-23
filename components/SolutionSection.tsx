import { solutionPoints } from "../data/site-data";
import SectionHeader from "./SectionHeader";

export default function SolutionSection() {
  return (
    <section className="section-padding bg-[var(--bg)]">
      <div className="container-custom">
        <SectionHeader
          eyebrow="What SynapCircuit Does"
          title="It turns a hardware idea into an engineering structure."
          description="SynapCircuit does not just answer electronics questions. It tries to convert a hardware idea into an engineering structure: parts, connections, power logic, validation risks, and export-ready outputs."
        />

        <div className="grid gap-6 rounded-[32px] border border-[var(--border)] bg-[var(--card)] p-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="rounded-3xl border border-[var(--border)] bg-white/5 p-6">
            <div className="mb-5 grid h-13 w-13 place-items-center rounded-2xl border border-[var(--primary)]/25 bg-[var(--primary)]/10 text-2xl text-[var(--primary)]">
              ✨
            </div>

            <p className="mb-3 text-sm font-black text-[var(--muted)]">
              Example Prompt
            </p>

            <p className="text-2xl font-black leading-snug text-white">
              “Create an ESP32 relay control PCB with safe driver logic.”
            </p>

            <p className="mt-5 leading-7 text-[var(--muted)]">
              Instead of only explaining relays, SynapCircuit tries to reason
              about the driver stage, power rail, protection diode, GPIO safety,
              and PCB-ready output structure.
            </p>
          </div>

          <div className="grid gap-3">
            {solutionPoints.map((point) => (
              <div
                key={point}
                className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-white/5 p-4 font-bold text-white"
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--primary)]/15 font-black text-[var(--primary)]">
                  ✓
                </span>
                {point}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}