import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about SynapCircuit, an AI-native PCB engineering platform founded by Aditya Sharma.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-white">
      <Navbar />

      <section className="border-b border-[var(--border)] bg-[radial-gradient(circle_at_50%_-15%,rgba(56,189,248,0.28),transparent_40%),linear-gradient(135deg,#0f2a4a_0%,#123a63_55%,#172554_100%)] py-24">
        <div className="container-custom">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.12em] text-[var(--primary)]">
            About SynapCircuit
          </p>

          <h1 className="max-w-5xl text-5xl font-black leading-tight tracking-[-0.06em] md:text-7xl">
            Building an AI-native engineering layer for modern electronics.
          </h1>

          <p className="mt-6 max-w-3xl text-xl leading-9 text-[var(--muted)]">
            SynapCircuit is being built to make electronics development faster,
            clearer, and more accessible. The goal is not to replace engineers,
            but to give them an AI copilot that understands circuits,
            components, constraints, and PCB workflows.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/editor"
              className="rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-black text-[#06211b]"
            >
              Open Editor
            </Link>

            <Link
              href="/#waitlist"
              className="rounded-full border border-[var(--border)] bg-white/5 px-6 py-3 text-sm font-black text-white"
            >
              Join Waitlist
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[var(--bg-dark)]">
        <div className="container-custom grid gap-6 lg:grid-cols-3">
          <div className="rounded-[32px] border border-[var(--border)] bg-[var(--card)] p-8">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.12em] text-[var(--primary)]">
              The Problem
            </p>

            <h2 className="text-3xl font-black tracking-tight text-white">
              Hardware development is still too manual.
            </h2>

            <p className="mt-5 leading-8 text-[var(--muted)]">
              Even a simple embedded system requires datasheets, component
              selection, voltage checks, wiring decisions, debugging, and PCB
              validation. Most beginners get lost before they build a working
              circuit.
            </p>
          </div>

          <div className="rounded-[32px] border border-[var(--border)] bg-[var(--card)] p-8">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.12em] text-[var(--primary)]">
              The Shift
            </p>

            <h2 className="text-3xl font-black tracking-tight text-white">
              Software has copilots. Hardware needs one too.
            </h2>

            <p className="mt-5 leading-8 text-[var(--muted)]">
              Developers already use AI to write code faster. But electronics
              engineers still manually read datasheets, map pins, validate
              voltage logic, and debug hardware mistakes. SynapCircuit brings
              AI-assisted workflows to electronics development.
            </p>
          </div>

          <div className="rounded-[32px] border border-[var(--border)] bg-[var(--card)] p-8">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.12em] text-[var(--primary)]">
              The Product
            </p>

            <h2 className="text-3xl font-black tracking-tight text-white">
              From idea to structured PCB logic.
            </h2>

            <p className="mt-5 leading-8 text-[var(--muted)]">
              SynapCircuit turns prompts into engineering structure: components,
              connections, BOMs, netlists, validation warnings, design notes,
              and eventually PCB-ready export files.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[var(--bg)]">
        <div className="container-custom">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.12em] text-[var(--primary)]">
              Founder
            </p>

            <h2 className="text-4xl font-black tracking-[-0.055em] text-white md:text-5xl">
              Built by Aditya Sharma.
            </h2>

            <p className="mt-6 text-lg leading-9 text-[var(--muted)]">
              SynapCircuit is founded by{" "}
              <strong className="text-white">Aditya Sharma</strong> with the
              vision of making electronics engineering more understandable and
              accessible for students, makers, embedded developers, robotics
              builders, and hardware startup founders.
            </p>

            <p className="mt-5 text-lg leading-9 text-[var(--muted)]">
              The mission is to reduce the distance between a hardware idea and
              a working electronics system. Instead of spending hours fighting
              datasheets, wiring confusion, and repeated PCB mistakes, builders
              should be able to focus on innovation.
            </p>

            <div className="mt-8 rounded-[28px] border border-sky-300/25 bg-sky-300/10 p-6">
              <p className="text-2xl font-black leading-9 text-white">
                “I want SynapCircuit to become the place where an idea becomes a
                real electronics system — faster, safer, and easier.”
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[var(--bg-dark)]">
        <div className="container-custom">
          <div className="rounded-[32px] border border-[var(--border)] bg-[var(--card)] p-8 md:p-12">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.12em] text-[var(--primary)]">
              Product Philosophy
            </p>

            <h2 className="max-w-4xl text-4xl font-black tracking-[-0.055em] text-white md:text-5xl">
              SynapCircuit is not just a chatbot for electronics.
            </h2>

            <p className="mt-6 max-w-4xl text-lg leading-9 text-[var(--muted)]">
              A normal chatbot can explain what a relay is. SynapCircuit is
              being designed to understand why a relay needs a driver, why a
              flyback diode matters, why 3.3V logic cannot blindly connect to a
              5V module, and how those decisions affect a real PCB.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {[
                "Electronics-aware reasoning",
                "PCB workflow understanding",
                "Component relationship mapping",
                "Voltage and power validation",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 font-black text-sky-100"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[var(--bg)]">
        <div className="container-custom text-center">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.12em] text-[var(--primary)]">
            Final Vision
          </p>

          <h2 className="mx-auto max-w-4xl text-4xl font-black tracking-[-0.055em] text-white md:text-5xl">
            The world’s most accessible AI-native electronics engineering
            platform.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl leading-8 text-[var(--muted)]">
            SynapCircuit is building toward a future where electronics ideas can
            move from natural language to validated PCB systems with intelligent
            automation.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}