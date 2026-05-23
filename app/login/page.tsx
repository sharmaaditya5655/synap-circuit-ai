import type { Metadata } from "next";
import Link from "next/link";
import AuthForm from "../../components/AuthForm";
import BrandLogo from "../../components/BrandLogo";

export const metadata: Metadata = {
  title: "Login",
  description: "Login to your SynapCircuit AI PCB editor.",
};

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_50%_-20%,rgba(56,189,248,0.35),transparent_40%),linear-gradient(135deg,#0f2a4a_0%,#123a63_55%,#172554_100%)] px-5 py-10 text-white">
      <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-md flex-col justify-center">
        <div className="mb-8">
          <BrandLogo />
        </div>

        <AuthForm mode="login" />

        <div className="mt-5 text-center text-sm text-[var(--muted)]">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-black text-[var(--primary)]">
            Signup
          </Link>
        </div>
      </div>
    </main>
  );
}