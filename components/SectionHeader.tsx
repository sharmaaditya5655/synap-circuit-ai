type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mx-auto mb-12 max-w-[820px] text-center">
      <div className="mb-4 text-sm font-black uppercase tracking-[0.11em] text-[var(--primary)]">
        {eyebrow}
      </div>

      <h2 className="text-4xl font-black leading-[1.05] tracking-[-0.055em] text-white md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
          {description}
        </p>
      )}
    </div>
  );
}