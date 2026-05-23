import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] bg-[radial-gradient(circle_at_55%_-15%,rgba(56,189,248,0.38),transparent_42%),linear-gradient(135deg,#0f2a4a_0%,#123a63_55%,#172554_100%)] py-24 text-center">
      <div className="container-custom flex flex-col items-center">
        <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[var(--border)] bg-white/5 px-3 py-2 text-sm font-black text-[var(--primary)]">
          <span className="h-2 w-2 rounded-full bg-[var(--primary)] shadow-[0_0_0_6px_rgba(125,211,252,0.12)]" />
          AI-native electronics engineering
        </div>

        <h1 className="max-w-[980px] text-5xl font-black leading-[0.98] tracking-[-0.07em] md:text-7xl">
          Turn Hardware Ideas Into{" "}
          <span className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] bg-clip-text text-transparent">
            PCB-Ready Systems
          </span>{" "}
          With Electronics-Aware AI.
        </h1>

        <p className="mt-6 max-w-[790px] text-xl leading-8 text-[var(--muted)]">
          SynapCircuit helps makers, students, and engineers convert natural
          language prompts into structured circuit architecture, component
          logic, validation notes, and PCB-ready engineering outputs.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link
            href="/editor"
            className="rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-black text-[#06211b] transition hover:-translate-y-0.5"
          >
            Open Editor
          </Link>

          <a
            href="#how"
            className="rounded-full border border-[var(--border)] bg-white/5 px-5 py-3 text-sm font-black text-white transition hover:-translate-y-0.5"
          >
            See How It Works
          </a>
        </div>

        <div className="mt-14 w-full max-w-[760px] overflow-hidden rounded-[28px] border border-blue-200/60 bg-slate-50 text-left text-slate-900 shadow-[0_34px_90px_rgba(2,6,23,0.28)]">
          <div className="flex h-[52px] items-center gap-2 border-b border-slate-200 bg-slate-50 px-5">
            <span className="h-3 w-3 rounded-full bg-slate-300" />
            <span className="h-3 w-3 rounded-full bg-slate-300" />
            <span className="h-3 w-3 rounded-full bg-slate-300" />

            <span className="ml-auto text-sm font-extrabold text-slate-800">
              SynapCircuit Editor
            </span>
          </div>

          <div className="grid min-h-[420px] grid-cols-[210px_1fr] max-md:grid-cols-1">
            <aside className="border-r border-slate-200 bg-slate-50 p-5 max-md:hidden">
              <div className="mb-5 grid h-10 w-10 place-items-center rounded-xl bg-slate-950 text-sm font-black tracking-wider text-white">
                SC
              </div>

              <div className="mb-3 h-10 rounded-xl border border-indigo-300 bg-indigo-50" />
              <div className="mb-3 h-10 rounded-xl border border-slate-200 bg-white" />
              <div className="mb-3 h-10 rounded-xl border border-slate-200 bg-white" />
              <div className="h-10 w-2/3 rounded-xl border border-slate-200 bg-white" />
            </aside>

            <main className="p-5">
              <div className="mb-4 rounded-[20px] border border-slate-200 bg-white p-5 leading-7 text-slate-800">
                <b className="mb-1 block">User</b>
                “Create an ESP32 relay control PCB with safe driver logic.”
              </div>

              <div className="mb-4 rounded-[20px] border border-indigo-300 bg-indigo-50 p-5 leading-7 text-slate-800">
                <b className="mb-1 block">SynapCircuit AI</b>
                Understanding voltage rails, relay driver requirements,
                protection components, netlist logic, and PCB workflow outputs.
              </div>

              <div className="mb-4 grid grid-cols-2 gap-3">
                {["Components", "Netlist", "Validation", "Export"].map(
                  (item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-indigo-300 bg-white px-4 py-3 font-black text-indigo-600"
                    >
                      {item}
                    </div>
                  )
                )}
              </div>

              <div className="rounded-2xl border border-slate-300 bg-white p-4 font-semibold text-slate-400">
                Ask SynapCircuit to design a PCB system...
              </div>
            </main>
          </div>
        </div>
      </div>
    </section>
  );
}