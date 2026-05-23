import { Bot, Cpu, Gauge, Home, Rocket, Wifi } from "lucide-react";
import SectionHeader from "./SectionHeader";

const useCases = [
  {
    title: "ESP32 Smart Systems",
    description:
      "Build WiFi and Bluetooth based boards with sensors, relays, displays, power rails, and safe GPIO connections.",
  },
  {
    title: "IoT Sensor Nodes",
    description:
      "Create sensor boards that collect data, use wireless modules, manage power, and connect signals in a clean PCB workflow.",
  },
  {
    title: "Robotics Control Boards",
    description:
      "Design boards for motors, drivers, sensors, and control logic with clear power and signal planning.",
  },
  {
    title: "Relay Automation Hardware",
    description:
      "Create relay boards with driver circuits, flyback protection, output terminals, and safe switching logic.",
  },
  {
    title: "Student PCB Projects",
    description:
      "Help beginners understand components, wiring, voltage checks, and PCB outputs without getting lost in datasheets.",
  },
  {
    title: "Hardware MVP Prototypes",
    description:
      "Move faster from product idea to first electronics architecture before doing detailed PCB layout and manufacturing.",
  },
];

const icons = [Cpu, Wifi, Bot, Home, Gauge, Rocket];

export default function UseCasesSection() {
  return (
    <section className="section-padding bg-[var(--bg)]">
      <div className="container-custom">
        <SectionHeader
          eyebrow="Use Cases"
          title="Built for real hardware workflows."
          description="SynapCircuit is useful for practical electronics projects where circuit architecture, component logic, validation, and PCB outputs matter."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {useCases.map((item, index) => {
            const Icon = icons[index] || Cpu;

            return (
              <div
                key={item.title}
                className="rounded-[28px] border border-[var(--border)] bg-[var(--card)] p-7 transition hover:-translate-y-1 hover:border-sky-300/40"
              >
                <div className="mb-5 grid h-13 w-13 place-items-center rounded-2xl border border-sky-300/25 bg-sky-300/10 text-sky-200">
                  <Icon size={24} />
                </div>

                <h3 className="text-xl font-black text-white">{item.title}</h3>

                <p className="mt-3 leading-7 text-[var(--muted)]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}