import Image from "next/image";
import Link from "next/link";

type BrandLogoProps = {
  href?: string;
  showText?: boolean;
  size?: "sm" | "md";
  onClick?: () => void;
};

export default function BrandLogo({
  href = "/",
  showText = true,
  size = "md",
  onClick,
}: BrandLogoProps) {
  const imageSize = size === "sm" ? 36 : 44;

  return (
    <Link
      href={href}
      onClick={onClick}
      className="flex items-center gap-3 font-black"
    >
      <span
        className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-white/10 shadow-sm"
        style={{
          width: imageSize,
          height: imageSize,
        }}
      >
        <Image
          src="/synapcircuit-logo.png"
          alt="SynapCircuit logo"
          fill
          className="object-cover"
          priority
        />
      </span>

      {showText && (
        <span className="text-xl tracking-tight text-white">SynapCircuit</span>
      )}
    </Link>
  );
}