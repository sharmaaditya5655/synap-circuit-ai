import Link from "next/link";
import BrandLogo from "./BrandLogo";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/your-github-username",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/your-linkedin-username",
  },
  {
    label: "X / Twitter",
    href: "https://x.com/your-twitter-username",
  },
  {
    label: "Email",
    href: "mailto:contact@synapcircuit.com",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] py-10 text-[var(--muted)]">
      <div className="container-custom grid gap-8 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <BrandLogo />

          <p className="mt-4 max-w-md leading-7">
            AI-native PCB engineering platform founded by Aditya Sharma. Turning
            hardware ideas into structured electronics systems.
          </p>
        </div>

        <div>
          <p className="mb-3 font-black text-white">Product</p>

          <div className="space-y-2">
            <Link href="/about" className="block hover:text-white">
              About
            </Link>

            <Link href="/#roadmap" className="block hover:text-white">
              Roadmap
            </Link>

            <Link href="/#waitlist" className="block hover:text-white">
              Waitlist
            </Link>

            <Link href="/editor" className="block hover:text-white">
              Open Editor
            </Link>
          </div>
        </div>

        <div>
          <p className="mb-3 font-black text-white">Connect</p>

          <div className="space-y-2">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={
                  link.href.startsWith("mailto:")
                    ? undefined
                    : "noopener noreferrer"
                }
                className="block hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}