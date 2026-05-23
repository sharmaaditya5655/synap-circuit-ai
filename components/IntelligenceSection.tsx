"use client";

import { useState } from "react";
import SectionHeader from "./SectionHeader";

const intelligenceItems = [
  {
    title: "PCB System Architecture",
    tagline: "Understands how a board is structured.",
    description:
      "SynapCircuit understands the main building blocks of a PCB: power input, voltage regulator, microcontroller, sensors, drivers, connectors, and output stages. It looks at how these blocks fit together as one complete electronics system.",
    example:
      "For an ESP32 + relay + sensor board, it can understand that the ESP32 needs a 3.3V rail, the relay may need a 5V rail, and both need safe signal connections.",
    bullets: [
      "Where power enters the board",
      "Where the microcontroller fits",
      "Where sensors and outputs connect",
      "How the board blocks work together",
    ],
  },
  {
    title: "Embedded Hardware Logic",
    tagline: "Understands microcontrollers, sensors, and modules.",
    description:
      "SynapCircuit understands common embedded hardware like ESP32, STM32, Arduino boards, sensors, displays, relays, motors, and wireless modules. It knows these parts have pins, voltage limits, and communication rules.",
    example:
      "If you use ESP32 with an OLED display, it can understand that I2C pins, 3.3V power, and pull-up resistors may be needed.",
    bullets: [
      "Which pins can be used",
      "Which voltage the module needs",
      "Which protocol connects the parts",
      "Which hardware limits matter",
    ],
  },
  {
    title: "Component Dependency Mapping",
    tagline: "Understands which parts need supporting circuits.",
    description:
      "Electronics parts rarely work alone. SynapCircuit understands that many components need support parts around them, such as resistors, capacitors, drivers, diodes, and regulators.",
    example:
      "A relay cannot be safely connected directly to an ESP32 GPIO. It needs a driver transistor or driver IC, and a flyback diode for protection.",
    bullets: [
      "Which part needs a driver",
      "Which part needs a resistor",
      "Which part needs protection",
      "Which support parts are missing",
    ],
  },
  {
    title: "Voltage & Signal Validation",
    tagline: "Checks voltage levels and unsafe signal connections.",
    description:
      "SynapCircuit understands that electronics can fail if voltage levels do not match. It checks if a 3.3V microcontroller is connected to a 5V module, if GPIO current is too high, or if a signal needs level shifting.",
    example:
      "If a 5V sensor output is connected to an ESP32 input, SynapCircuit can warn that this may damage the 3.3V GPIO.",
    bullets: [
      "Is 5V touching a 3.3V pin?",
      "Is a GPIO overloaded?",
      "Is a level shifter needed?",
      "Is the signal connection safe?",
    ],
  },
  {
    title: "Power Rail Planning",
    tagline: "Understands how power flows through the circuit.",
    description:
      "SynapCircuit understands that every board needs a stable power system. It checks where power comes from, which regulator is needed, how much current parts may use, and where capacitors should be added.",
    example:
      "An ESP32 relay board may need USB 5V input, a 3.3V regulator for the ESP32, and a separate 5V rail for relay coils.",
    bullets: [
      "Where input power comes from",
      "Which voltage regulator is needed",
      "How much current parts may draw",
      "Where capacitors should be added",
    ],
  },
  {
    title: "Datasheet-Aware Reasoning",
    tagline: "Uses component rules from datasheets.",
    description:
      "SynapCircuit is designed to use datasheet information such as pinouts, voltage limits, current ratings, recommended circuits, and operating conditions. This helps avoid wrong assumptions about parts.",
    example:
      "A datasheet may show that a pin is input-only or that a chip needs specific capacitors near its power pins.",
    bullets: [
      "What each pin is used for",
      "Maximum safe voltage and current",
      "Recommended circuit from the datasheet",
      "Important limits of the component",
    ],
  },
  {
    title: "Engineering Constraint Checks",
    tagline: "Follows real electronics design rules.",
    description:
      "SynapCircuit understands practical engineering rules that matter in real hardware. It can check for missing protection parts, unsafe direct connections, missing capacitors, or design choices that may cause PCB failure.",
    example:
      "A relay coil needs flyback protection. A voltage regulator needs input and output capacitors. USB-C power input needs correct CC resistors.",
    bullets: [
      "Is a protection diode missing?",
      "Are required capacitors missing?",
      "Is a direct connection unsafe?",
      "Could this fail on a real PCB?",
    ],
  },
  {
    title: "PCB Workflow Intelligence",
    tagline: "Understands the full path from idea to PCB.",
    description:
      "SynapCircuit understands the electronics workflow: idea, component selection, circuit blocks, wiring logic, validation, BOM, netlist, export, and PCB handoff. This makes it more than a text assistant.",
    example:
      "A prompt like ‘build an ESP32 relay board’ can become component logic, wiring plan, validation notes, BOM, and netlist-style output.",
    bullets: [
      "Turn idea into circuit blocks",
      "Turn blocks into connections",
      "Turn connections into validation",
      "Turn outputs into PCB workflow",
    ],
  },
];

export default function IntelligenceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = intelligenceItems[activeIndex];

  return (
    <section className="section-padding bg-[var(--bg)]">
      <div className="container-custom">
        <SectionHeader
          eyebrow="Core Intelligence"
          title="AI that understands electronics."
          description="SynapCircuit is built to understand electronics, not just write text. It understands circuit blocks, components, voltage levels, power rails, datasheet rules, and PCB workflows in a simple engineering way."
        />

        <div className="mb-10 rounded-[32px] border border-[var(--border)] bg-[var(--card)] p-7 md:p-8">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.12em] text-[var(--primary)]">
            Simple Example
          </p>

          <h3 className="text-2xl font-black text-white md:text-3xl">
            “Build an ESP32 relay control circuit”
          </h3>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <h4 className="font-black text-red-200">Normal chatbot</h4>

              <ul className="mt-3 space-y-2 text-[var(--muted)]">
                <li>• Explains the idea in text</li>
                <li>• May miss voltage and safety limits</li>
                <li>• Does not create a PCB workflow</li>
              </ul>
            </div>

            <div className="rounded-3xl border border-sky-300/25 bg-sky-300/10 p-5">
              <h4 className="font-black text-sky-200">SynapCircuit</h4>

              <ul className="mt-3 space-y-2 text-slate-100">
                <li>• Understands the circuit structure</li>
                <li>• Selects support parts like drivers and diodes</li>
                <li>• Checks voltage, GPIO, and power rail safety</li>
                <li>• Creates structured PCB-ready outputs</li>
              </ul>
            </div>
          </div>

          <p className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-lg font-bold leading-8 text-white">
            Simple meaning: “SynapCircuit does not only talk about electronics —
            it understands how electronics systems should be built.”
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-3 sm:grid-cols-2">
            {intelligenceItems.map((item, index) => (
              <button
                key={item.title}
                onClick={() => setActiveIndex(index)}
                className={`rounded-2xl border p-5 text-left transition hover:-translate-y-1 ${
                  activeIndex === index
                    ? "border-sky-300/50 bg-sky-300/10"
                    : "border-[var(--border)] bg-[var(--card)] hover:border-sky-300/30"
                }`}
              >
                <p className="mb-3 text-xs font-black text-[var(--primary)]">
                  0{index + 1}
                </p>

                <h3 className="text-xl font-black text-white">{item.title}</h3>

                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  {item.tagline}
                </p>
              </button>
            ))}
          </div>

          <div className="sticky top-28 h-fit rounded-[32px] border border-sky-300/25 bg-[#123a63] p-7 shadow-2xl">
            <p className="mb-3 text-sm font-black uppercase tracking-[0.12em] text-[var(--primary)]">
              Intelligence Layer
            </p>

            <h3 className="text-3xl font-black text-white">{active.title}</h3>

            <p className="mt-4 text-lg font-semibold leading-8 text-sky-100">
              {active.tagline}
            </p>

            <p className="mt-4 leading-8 text-slate-100">
              {active.description}
            </p>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="mb-3 text-sm font-black text-sky-200">Example</p>
              <p className="leading-7 text-slate-100">{active.example}</p>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {active.bullets.map((bullet) => (
                <div
                  key={bullet}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-bold text-slate-100"
                >
                  {bullet}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}