import { audiences } from "../data/site-data";
import SectionHeader from "./SectionHeader";

export default function AudienceSection() {
  return (
    <section className="section-padding bg-[var(--bg-dark)]">
      <div className="container-custom">
        <SectionHeader
          eyebrow="Who Is It For?"
          title="Built for makers, students, startups, and hardware innovators."
          description="SynapCircuit helps different levels of builders move from idea to electronics architecture faster."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {audiences.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-[var(--border)] bg-white/5 p-5 text-center text-lg font-black text-white"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}