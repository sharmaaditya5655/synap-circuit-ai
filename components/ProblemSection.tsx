import {
  Bug,
  Cable,
  Cpu,
  FileWarning,
  Gauge,
  MonitorCog,
  Timer,
  TriangleAlert,
  Zap,
} from "lucide-react";
import { problemCards } from "../data/site-data";
import SectionHeader from "./SectionHeader";

const icons = [FileWarning, Cpu, Cable, Bug, MonitorCog, Zap, Timer, TriangleAlert, Gauge];

export default function ProblemSection() {
  return (
    <section id="problem" className="section-padding bg-[var(--bg-dark)]">
      <div className="container-custom">
        <SectionHeader
          eyebrow="The Problem"
          title="Electronics development is still harder than it should be."
          description="Today, building hardware is extremely complex. Engineers and students struggle with datasheets, wiring, debugging, compatibility, voltage mismatches and expensive PCB failures."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {problemCards.map((card, index) => {
            const Icon = icons[index] || TriangleAlert;

            return (
              <div
                key={card.title}
                className="card-hover rounded-[28px] border border-[var(--border)] bg-[var(--card)] p-7"
              >
                <div className="mb-5 grid h-13 w-13 place-items-center rounded-2xl border border-yellow-400/25 bg-yellow-400/10 text-yellow-300">
                  <Icon size={24} />
                </div>

                <h3 className="text-xl font-black tracking-tight text-white">
                  {card.title}
                </h3>

                <p className="mt-3 leading-7 text-[var(--muted)]">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}