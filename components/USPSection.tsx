const uspLines = [
  {
    title: "Electronics-Aware AI",
    description:
      "Reasoning beyond text generation — built to understand circuits, components, and hardware constraints.",
  },
  {
    title: "Datasheet-Grounded Intelligence",
    description:
      "Designed to move toward pinouts, voltage limits, reference circuits, and component-level engineering context.",
  },
  {
    title: "PCB Workflow Automation",
    description:
      "From idea to architecture, validation, BOM, netlist, and export-ready engineering outputs.",
  },
  {
    title: "Engineering Validation Layer",
    description:
      "Detect voltage mismatches, unsafe connections, missing drivers, and real-world design risks.",
  },
];

export default function USPSection() {
  return (
    <section className="border-y border-[var(--border)] bg-[var(--bg-dark)] py-12">
      <div className="container-custom">
        <div className="mb-8 text-center">
          <p className="mb-3 text-sm font-black uppercase tracking-[0.12em] text-[var(--primary)]">
            Deep-Tech Positioning
          </p>

          <h2 className="text-3xl font-black tracking-[-0.045em] text-white md:text-4xl">
            Not just AI chat — an engineering intelligence layer.
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {uspLines.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[var(--border)] bg-white/5 p-5"
            >
              <h3 className="text-base font-black text-sky-100">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}