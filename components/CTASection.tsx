import Link from "next/link";

export default function CTASection() {
  return (
    <section className="border-t border-[var(--border)] bg-[var(--bg-dark)] py-24 text-center">
      <div className="container-custom">
        <h2 className="text-4xl font-black tracking-[-0.055em] text-white md:text-5xl">
          Chat with AI. Build real electronics.
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
          From prompt to PCB — without complex engineering tools.
        </p>

        <div className="mt-8">
          <Link
            href="/login"
            className="rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-black text-[#06211b] transition hover:-translate-y-0.5"
          >
            Open Editor
          </Link>
        </div>
      </div>
    </section>
  );
}