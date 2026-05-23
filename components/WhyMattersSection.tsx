import SectionHeader from "./SectionHeader";

export default function WhyMattersSection() {
  return (
    <section id="why" className="section-padding bg-[var(--bg)]">
      <div className="container-custom">
        <SectionHeader
          eyebrow="Why This Matters"
          title="Hardware engineering still lacks AI-native workflows."
          description="Software developers already use AI copilots. But hardware engineers still read long datasheets manually, connect circuits manually, debug manually, and validate manually."
        />

        <div className="rounded-[30px] border border-[var(--primary)]/25 bg-[var(--primary)]/10 p-8 text-center">
          <h3 className="text-2xl font-black text-white md:text-3xl">
            SynapCircuit brings AI-assisted engineering workflows to electronics
            development.
          </h3>

          <p className="mx-auto mt-4 max-w-3xl leading-8 text-[var(--muted)]">
            The goal is to reduce development time, wiring mistakes, hardware
            complexity, and debugging effort so builders can focus on creating
            real products.
          </p>
        </div>
      </div>
    </section>
  );
}