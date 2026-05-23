import { faqs } from "../data/site-data";
import SectionHeader from "./SectionHeader";

export default function FAQSection() {
  return (
    <section className="section-padding bg-[var(--bg-dark)]">
      <div className="container-custom">
        <SectionHeader
          eyebrow="FAQ"
          title="Common questions about SynapCircuit."
        />

        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-[24px] border border-[var(--border)] bg-white/5 p-6"
            >
              <h3 className="font-black text-white">{faq.question}</h3>

              <p className="mt-3 leading-7 text-[var(--muted)]">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}