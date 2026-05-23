import type { Metadata } from "next";
import { redirect } from "next/navigation";
import EditorShell from "../../components/EditorShell";
import { createClient } from "../../lib/supabase/server";

export const metadata: Metadata = {
  title: "Editor",
  description: "SynapCircuit AI PCB engineering workspace.",
};

export default async function EditorPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const userName =
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    user.email ||
    "User";

  const avatarUrl = user.user_metadata?.avatar_url || "";

  return (
    <EditorShell
      user={{
        id: user.id,
        email: user.email || "",
        name: userName,
        avatarUrl,
      }}
    />
  );
}