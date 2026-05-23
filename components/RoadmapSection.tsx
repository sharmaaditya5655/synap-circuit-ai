import SectionHeader from "./SectionHeader";

const roadmapItems = [
  {
    phase: "01",
    title: "AI Circuit Architecture",
    description:
      "Turn a simple hardware prompt into circuit blocks, required components, power rails, and signal flow.",
  },
  {
    phase: "02",
    title: "Smart Validation Engine",
    description:
      "Check common hardware mistakes like wrong voltage levels, missing drivers, unsafe GPIO usage, and missing protection parts.",
  },
  {
    phase: "03",
    title: "BOM & Netlist Output",
    description:
      "Generate clean component lists and connection maps that can be used for PCB planning and engineering review.",
  },
  {
    phase: "04",
    title: "KiCad Export Workflow",
    description:
      "Prepare circuit data for KiCad and EDA tools so users can move from AI output to real PCB design faster.",
  },
  {
    phase: "05",
    title: "Datasheet-Aware AI",
    description:
      "Use datasheets to understand pinouts, voltage ratings, current limits, and recommended circuit designs.",
  },
  {
    phase: "06",
    title: "Autonomous PCB Assistant",
    description:
      "Move toward auto-routing support, firmware context, thermal checks, EMI warnings, and manufacturing-ready outputs.",
  },
];

export default function RoadmapSection() {
  return (
    <section id="roadmap" className="section-padding bg-[var(--bg)]">
      <div className="container-custom">
        <SectionHeader
          eyebrow="Roadmap"
          title="From AI assistant to PCB engineering engine."
          description="SynapCircuit is moving toward a complete AI-native electronics workflow: prompt, architecture, validation, export, and manufacturing-ready PCB outputs."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {roadmapItems.map((item) => (
            <div
              key={item.phase}
              className="rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-6 transition hover:-translate-y-1 hover:border-sky-300/40"
            >
              <p className="mb-4 text-sm font-black text-[var(--primary)]">
                {item.phase}
              </p>

              <h3 className="text-xl font-black text-white">{item.title}</h3>

              <p className="mt-3 leading-7 text-[var(--muted)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}