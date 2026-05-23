"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Cpu, Download, FileJson } from "lucide-react";
import { createClient } from "../lib/supabase/client";
import BrandLogo from "./BrandLogo";

type EditorUser = {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
};

type ModelResponse = {
  summary?: string;
  answer?: string;
  text?: string;

  bom?: unknown;
  netlist?: unknown;
  validation?: unknown;
  notes?: unknown;
  warnings?: unknown;
  components?: unknown;

  [key: string]: unknown;
};

type Chat = {
  id: string;
  title: string;
  user_id: string;
  created_at: string;
  updated_at: string;
};

type DbMessage = {
  id: string;
  chat_id: string;
  user_id: string;
  role: "user" | "ai";
  content: ModelResponse;
  created_at: string;
};

type TextMessage = {
  type: "text";
  role: "user";
  content: string;
};

type LoadingMessage = {
  type: "loading";
  role: "ai";
};

type AiModelMessage = {
  type: "model";
  role: "ai";
  data: ModelResponse;
};

type Message = TextMessage | LoadingMessage | AiModelMessage;

const examples = [
  "Create an ESP32 home automation system with 4 relays",
  "Build a temperature monitor with OLED",
  "Design a 4 relay control board",
  "Create an IoT sensor node PCB",
];

const loadingSteps = [
  "Analyzing hardware requirement...",
  "Selecting components...",
  "Generating netlist...",
  "Running validation...",
  "Preparing PCB outputs...",
];

export default function EditorShell({ user }: { user: EditorUser }) {
  const router = useRouter();
  const supabase = createClient();

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState<Message[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingStepIndex, setLoadingStepIndex] = useState(0);

  const [chats, setChats] = useState<Chat[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [loadingChats, setLoadingChats] = useState(true);
  const [openMenuChatId, setOpenMenuChatId] = useState<string | null>(null);

  const filteredChats = useMemo(() => {
    return chats.filter((chat) =>
      chat.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [chats, search]);

  useEffect(() => {
    loadChats();

    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setSidebarOpen(false);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isGenerating) {
      setLoadingStepIndex(0);
      return;
    }

    const interval = setInterval(() => {
      setLoadingStepIndex((prev) => {
        if (prev >= loadingSteps.length - 1) return prev;
        return prev + 1;
      });
    }, 700);

    return () => clearInterval(interval);
  }, [isGenerating]);

  async function loadChats() {
    setLoadingChats(true);

    const { data, error } = await supabase
      .from("chats")
      .select("*")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false });

    if (!error && data) {
      setChats(data as Chat[]);
    }

    setLoadingChats(false);
  }

  async function createNewChat() {
    const { data, error } = await supabase
      .from("chats")
      .insert({
        user_id: user.id,
        title: "New Chat",
      })
      .select()
      .single();

    if (error || !data) {
      alert(error?.message || "Unable to create chat.");
      return null;
    }

    const newChat = data as Chat;

    setChats((prev) => [newChat, ...prev]);
    setActiveChatId(newChat.id);
    setMessages([]);
    setInput("");

    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setSidebarOpen(false);
    }

    return newChat;
  }

  async function handleNewChat() {
    setIsGenerating(false);
    setOpenMenuChatId(null);
    await createNewChat();
  }

  async function loadMessages(chatId: string) {
    setOpenMenuChatId(null);
    setActiveChatId(chatId);
    setMessages([]);

    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setSidebarOpen(false);
    }

    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .eq("chat_id", chatId)
      .eq("user_id", user.id)
      .order("created_at", { ascending: true });

    if (error) {
      alert(error.message);
      return;
    }

    const uiMessages: Message[] =
      data?.map((msg: DbMessage) => {
        if (msg.role === "user") {
          return {
            type: "text",
            role: "user",
            content: getString(msg.content.text) || "",
          };
        }

        return {
          type: "model",
          role: "ai",
          data: msg.content,
        };
      }) || [];

    setMessages(uiMessages);
  }

  async function saveMessage(
    chatId: string,
    role: "user" | "ai",
    content: ModelResponse
  ) {
    const { error } = await supabase.from("messages").insert({
      chat_id: chatId,
      user_id: user.id,
      role,
      content,
    });

    if (error) {
      console.error("Save message error:", error.message);
    }
  }

  async function updateChatTitle(chatId: string, title: string) {
    const cleanTitle = title.trim().slice(0, 60) || "New Chat";

    const { data, error } = await supabase
      .from("chats")
      .update({
        title: cleanTitle,
        updated_at: new Date().toISOString(),
      })
      .eq("id", chatId)
      .eq("user_id", user.id)
      .select()
      .single();

    if (!error && data) {
      const updatedChat = data as Chat;

      setChats((prev) =>
        prev
          .map((chat) => (chat.id === chatId ? updatedChat : chat))
          .sort(
            (a, b) =>
              new Date(b.updated_at).getTime() -
              new Date(a.updated_at).getTime()
          )
      );
    }
  }

  async function renameChat(chat: Chat) {
    setOpenMenuChatId(null);

    const newTitle = window.prompt("Rename chat", chat.title);

    if (!newTitle || newTitle.trim() === chat.title) return;

    await updateChatTitle(chat.id, newTitle);
  }

  async function deleteChat(chatId: string) {
    setOpenMenuChatId(null);

    const confirmDelete = window.confirm(
      "Delete this chat? This action cannot be undone."
    );

    if (!confirmDelete) return;

    const { error } = await supabase
      .from("chats")
      .delete()
      .eq("id", chatId)
      .eq("user_id", user.id);

    if (error) {
      alert(error.message);
      return;
    }

    setChats((prev) => prev.filter((chat) => chat.id !== chatId));

    if (activeChatId === chatId) {
      setActiveChatId(null);
      setMessages([]);
    }
  }

  async function handleSend() {
    if (!input.trim() || isGenerating) return;

    const userPrompt = input.trim();

    let chatId = activeChatId;

    if (!chatId) {
      const newChat = await createNewChat();
      if (!newChat) return;

      chatId = newChat.id;

      await updateChatTitle(chatId, generateTitleFromPrompt(userPrompt));
    } else {
      const activeChat = chats.find((chat) => chat.id === chatId);

      if (activeChat?.title === "New Chat") {
        await updateChatTitle(chatId, generateTitleFromPrompt(userPrompt));
      }
    }

    const userMessage: TextMessage = {
      type: "text",
      role: "user",
      content: userPrompt,
    };

    const loadingMessage: LoadingMessage = {
      type: "loading",
      role: "ai",
    };

    setMessages((prev) => [...prev, userMessage, loadingMessage]);
    setInput("");
    setIsGenerating(true);

    await saveMessage(chatId, "user", {
      text: userPrompt,
    });

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: userPrompt,
          chatId,
          userId: user.id,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to get model response.");
      }

      const data: ModelResponse = await res.json();

      const aiMessage: AiModelMessage = {
        type: "model",
        role: "ai",
        data,
      };

      setMessages((prev) => {
        const withoutLoading = prev.filter(
          (message) => message.type !== "loading"
        );

        return [...withoutLoading, aiMessage];
      });

      await saveMessage(chatId, "ai", data);

      await updateChatTitle(chatId, generateTitleFromPrompt(userPrompt));
    } catch {
      const errorData: ModelResponse = {
        answer:
          "Unable to connect to SynapCircuit API right now. Please check your API route or model connection.",
      };

      const aiMessage: AiModelMessage = {
        type: "model",
        role: "ai",
        data: errorData,
      };

      setMessages((prev) => {
        const withoutLoading = prev.filter(
          (message) => message.type !== "loading"
        );

        return [...withoutLoading, aiMessage];
      });

      await saveMessage(chatId, "ai", errorData);
    } finally {
      setIsGenerating(false);
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <main className="flex h-screen overflow-hidden bg-[#0b213b] text-white">
      {sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm md:hidden"
          aria-label="Close sidebar overlay"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-[85vw] max-w-[320px] overflow-hidden border-r border-white/10 bg-[#0f2a4a] transition-transform duration-300 md:relative md:z-auto md:max-w-none md:shrink-0 md:translate-x-0 ${
          sidebarOpen ? "translate-x-0 md:w-[300px]" : "-translate-x-full md:w-0"
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-[70px] items-center justify-between px-4">
            <BrandLogo size="sm" />

            <button
              onClick={() => setSidebarOpen(false)}
              className="rounded-lg px-2 py-1 text-lg text-[var(--muted)] hover:bg-white/10 hover:text-white"
            >
              ×
            </button>
          </div>

          {/* New Chat + Search */}
          <div className="space-y-3 px-4 pb-4">
            <button
              onClick={handleNewChat}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm font-bold text-white hover:bg-white/10"
            >
              + New Chat
            </button>

            <input
              type="text"
              placeholder="Search chats..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 focus:border-[var(--primary)]"
            />
          </div>

          {/* Recent Chats */}
          <div className="flex-1 overflow-y-auto px-4">
            <p className="mb-3 text-xs font-black uppercase tracking-[0.12em] text-[var(--muted)]">
              Recent Chats
            </p>

            {loadingChats ? (
              <p className="text-sm text-[var(--muted)]">Loading chats...</p>
            ) : filteredChats.length === 0 ? (
              <p className="text-sm text-[var(--muted)]">No chats yet.</p>
            ) : (
              <div className="space-y-2">
                {filteredChats.map((chat) => (
                  <div key={chat.id} className="relative">
                    <div
                      className={`group flex items-center rounded-xl pr-2 transition ${
                        activeChatId === chat.id
                          ? "bg-white/10"
                          : "hover:bg-white/5"
                      }`}
                    >
                      <button
                        onClick={() => loadMessages(chat.id)}
                        className={`min-w-0 flex-1 truncate px-4 py-3 text-left text-sm font-semibold transition ${
                          activeChatId === chat.id
                            ? "text-white"
                            : "text-[var(--muted)] group-hover:text-white"
                        }`}
                      >
                        {chat.title}
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenMenuChatId((current) =>
                            current === chat.id ? null : chat.id
                          );
                        }}
                        className={`grid h-8 w-8 place-items-center rounded-lg text-lg transition ${
                          openMenuChatId === chat.id
                            ? "bg-white/10 text-white"
                            : "text-[var(--muted)] opacity-0 group-hover:opacity-100 hover:bg-white/10 hover:text-white"
                        }`}
                        aria-label="Chat options"
                      >
                        ⋯
                      </button>
                    </div>

                    {openMenuChatId === chat.id && (
                      <div className="absolute right-2 top-10 z-20 w-36 overflow-hidden rounded-xl border border-white/10 bg-[#123a63] p-1 shadow-2xl">
                        <button
                          onClick={() => renameChat(chat)}
                          className="w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-white hover:bg-white/10"
                        >
                          Rename
                        </button>

                        <button
                          onClick={() => deleteChat(chat.id)}
                          className="w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-red-300 hover:bg-red-500/10"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Profile / Settings */}
          <div className="border-t border-white/10 p-4">
            <div className="rounded-xl px-3 py-3 hover:bg-white/5">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--primary)] text-sm font-black text-[#06211b]">
                  {user.name.charAt(0).toUpperCase()}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold text-white">
                    {user.name}
                  </span>
                  <span className="block truncate text-xs text-[var(--muted)]">
                    {user.email}
                  </span>
                </span>
              </div>

              <button
                onClick={handleLogout}
                className="mt-3 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-left text-sm font-bold text-[var(--muted)] hover:text-white"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Chat */}
      <section className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="flex h-[64px] items-center justify-between border-b border-white/10 px-4 md:h-[70px] md:px-5">
          <div className="flex items-center gap-3">
            {!sidebarOpen && (
              <button
                onClick={() => setSidebarOpen(true)}
                className="rounded-lg px-3 py-2 text-lg text-white hover:bg-white/10"
                aria-label="Open sidebar"
              >
                ☰
              </button>
            )}

            <p className="text-sm font-black md:text-base">SynapCircuit AI</p>
          </div>

          <Link
            href="/"
            className="text-xs font-semibold text-[var(--muted)] hover:text-white md:text-sm"
          >
            <span className="hidden sm:inline">Back to Website</span>
            <span className="sm:hidden">Back</span>
          </Link>
        </header>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto px-4 py-6 md:px-5 md:py-8">
          <div className="mx-auto flex min-h-full max-w-3xl flex-col">
            {messages.length === 0 ? (
              <div className="m-auto text-center">
                <div className="mx-auto mb-5 flex justify-center">
                  <BrandLogo showText={false} size="md" />
                </div>

                <h1 className="text-2xl font-black tracking-tight md:text-3xl">
                  What do you want to build?
                </h1>

                <p className="mx-auto mt-3 max-w-md leading-7 text-[var(--muted)]">
                  Describe your electronics project. SynapCircuit will help
                  generate PCB logic, BOM, netlist, and validation notes.
                </p>

                <div className="mt-6 grid gap-3 text-left md:grid-cols-2">
                  {examples.map((example) => (
                    <button
                      key={example}
                      onClick={() => setInput(example)}
                      className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm font-semibold text-[var(--muted)] hover:border-[var(--primary)] hover:text-white"
                    >
                      {example}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {messages.map((message, index) => {
                  if (message.type === "text") {
                    return (
                      <div key={index} className="flex justify-end">
                        <div className="max-w-[92%] rounded-2xl bg-sky-300 px-4 py-3 text-sm font-semibold leading-7 text-slate-950 md:max-w-[82%] md:px-5 md:py-4 md:text-base">
                          {message.content}
                        </div>
                      </div>
                    );
                  }

                  if (message.type === "loading") {
                    return (
                      <div key={index} className="flex justify-start">
                        <div className="w-full rounded-[22px] border border-sky-300/25 bg-[#123a63] p-4 text-white shadow-lg md:rounded-[24px] md:p-5">
                          <p className="mb-4 text-sm font-black text-sky-200">
                            SynapCircuit AI
                          </p>

                          <div className="space-y-3">
                            {loadingSteps.map((step, stepIndex) => {
                              const isDone = stepIndex < loadingStepIndex;
                              const isActive =
                                stepIndex === loadingStepIndex;

                              return (
                                <div
                                  key={step}
                                  className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold ${
                                    isDone
                                      ? "border-emerald-300/30 bg-emerald-400/10 text-emerald-200"
                                      : isActive
                                      ? "border-sky-300/30 bg-sky-400/10 text-sky-100"
                                      : "border-white/10 bg-white/5 text-slate-400"
                                  }`}
                                >
                                  <span
                                    className={`grid h-5 w-5 place-items-center rounded-full text-xs ${
                                      isDone
                                        ? "bg-emerald-300 text-emerald-950"
                                        : isActive
                                        ? "animate-pulse bg-sky-300 text-slate-950"
                                        : "bg-white/10 text-slate-400"
                                    }`}
                                  >
                                    {isDone ? "✓" : isActive ? "•" : ""}
                                  </span>

                                  {step}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div key={index} className="flex justify-start">
                      <ModelResponseRenderer data={message.data} />
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Input */}
        <div className="border-t border-white/10 px-3 py-3 md:px-5 md:py-4">
          <div className="mx-auto flex max-w-3xl items-end gap-2 rounded-2xl border border-white/10 bg-white/5 p-2 md:gap-3 md:p-3">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Message SynapCircuit..."
              rows={1}
              disabled={isGenerating}
              className="max-h-32 min-h-11 flex-1 resize-none bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-slate-400 disabled:opacity-60 md:text-base"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
            />

            <button
              onClick={handleSend}
              disabled={isGenerating}
              className="rounded-xl bg-[var(--primary)] px-4 py-3 text-sm font-black text-[#06211b] disabled:cursor-not-allowed disabled:opacity-60 md:px-5"
            >
              {isGenerating ? "..." : "Send"}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

function ModelResponseRenderer({ data }: { data: ModelResponse }) {
  const primaryText =
    getString(data.summary) || getString(data.answer) || getString(data.text);

  const knownKeys = [
    "summary",
    "answer",
    "text",
    "bom",
    "netlist",
    "validation",
    "notes",
    "warnings",
    "components",
    "rawPrompt",
  ];

  const extraEntries = Object.entries(data).filter(
    ([key, value]) => !knownKeys.includes(key) && value !== undefined
  );

  return (
    <div className="w-full rounded-[22px] border border-sky-300/25 bg-[#123a63] p-4 shadow-lg md:rounded-[24px] md:p-5">
      <p className="mb-3 text-sm font-black text-sky-200">SynapCircuit AI</p>

      {primaryText && <p className="leading-8 text-white">{primaryText}</p>}

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {data.components !== undefined && (
          <OutputBlock title="Components" value={data.components} />
        )}

        {data.bom !== undefined && <OutputBlock title="BOM" value={data.bom} />}

        {data.netlist !== undefined && (
          <OutputBlock title="Netlist" value={data.netlist} />
        )}

        {data.validation !== undefined && (
          <OutputBlock title="Validation" value={data.validation} />
        )}

        {data.warnings !== undefined && (
          <OutputBlock title="Warnings" value={data.warnings} />
        )}

        {data.notes !== undefined && (
          <OutputBlock title="Design Notes" value={data.notes} />
        )}

        {extraEntries.map(([key, value]) => (
          <OutputBlock key={key} title={formatTitle(key)} value={value} />
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <ActionButton
          onClick={() => downloadJSON(data)}
          icon={<FileJson size={16} />}
        >
          Export JSON
        </ActionButton>

        <ActionButton
          onClick={() => downloadBOMCSV(data.bom)}
          icon={<Download size={16} />}
        >
          Download BOM
        </ActionButton>

        <ActionButton onClick={showKiCadPlaceholder} icon={<Cpu size={16} />}>
          Generate KiCad
        </ActionButton>
      </div>
    </div>
  );
}

function OutputBlock({ title, value }: { title: string; value: unknown }) {
  return (
    <div className="rounded-2xl border border-sky-300/25 bg-[#0b213b] p-4">
      <h3 className="mb-3 font-black text-sky-200">{title}</h3>

      <div className="space-y-2">{renderValue(value)}</div>
    </div>
  );
}

function renderValue(value: unknown): React.ReactNode {
  if (value === null || value === undefined) {
    return <p className="text-sm leading-6 text-white">No data available.</p>;
  }

  if (
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return (
      <p className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm leading-6 text-white">
        {String(value)}
      </p>
    );
  }

  if (Array.isArray(value)) {
    if (value.length === 0) {
      return <p className="text-sm leading-6 text-white">No items.</p>;
    }

    return value.map((item, index) => (
      <div
        key={index}
        className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm leading-6 text-white"
      >
        {typeof item === "object" && item !== null ? (
          <pre className="whitespace-pre-wrap break-words font-sans">
            {JSON.stringify(item, null, 2)}
          </pre>
        ) : (
          String(item)
        )}
      </div>
    ));
  }

  if (typeof value === "object") {
    return (
      <pre className="whitespace-pre-wrap break-words rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm leading-6 text-white">
        {JSON.stringify(value, null, 2)}
      </pre>
    );
  }

  return <p className="text-sm leading-6 text-white">Unsupported output.</p>;
}

function getString(value: unknown) {
  return typeof value === "string" ? value : "";
}

function formatTitle(key: string) {
  return key
    .replace(/_/g, " ")
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function generateTitleFromPrompt(prompt: string) {
  return prompt.length > 42 ? `${prompt.slice(0, 42)}...` : prompt;
}

function downloadJSON(data: ModelResponse) {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], {
    type: "application/json",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "synapcircuit-output.json";
  link.click();

  URL.revokeObjectURL(url);
}

function downloadBOMCSV(bom: unknown) {
  if (!bom) {
    alert("No BOM data available.");
    return;
  }

  let csv = "";

  if (Array.isArray(bom)) {
    if (bom.length === 0) {
      alert("BOM is empty.");
      return;
    }

    if (typeof bom[0] === "object" && bom[0] !== null) {
      const rows = bom as Record<string, unknown>[];
      const headers = Array.from(
        new Set(rows.flatMap((row) => Object.keys(row)))
      );

      csv += `${headers.join(",")}\n`;

      rows.forEach((row) => {
        csv += `${headers
          .map((header) => escapeCSVValue(row[header]))
          .join(",")}\n`;
      });
    } else {
      csv += "item\n";

      bom.forEach((item) => {
        csv += `${escapeCSVValue(item)}\n`;
      });
    }
  } else if (typeof bom === "object") {
    const bomObject = bom as Record<string, unknown>;
    csv += "key,value\n";

    Object.entries(bomObject).forEach(([key, value]) => {
      csv += `${escapeCSVValue(key)},${escapeCSVValue(value)}\n`;
    });
  } else {
    csv += "item\n";
    csv += `${escapeCSVValue(bom)}\n`;
  }

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "synapcircuit-bom.csv";
  link.click();

  URL.revokeObjectURL(url);
}

function escapeCSVValue(value: unknown) {
  const stringValue =
    typeof value === "object" && value !== null
      ? JSON.stringify(value)
      : String(value ?? "");

  const escaped = stringValue.replace(/"/g, '""');

  return `"${escaped}"`;
}

function showKiCadPlaceholder() {
  alert("KiCad export coming soon. Later this will call /api/export/kicad.");
}

function ActionButton({
  children,
  onClick,
  icon,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  icon?: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-xl border border-[var(--primary)]/30 bg-[var(--primary)]/10 px-4 py-2 text-sm font-black text-[var(--primary)] transition hover:-translate-y-0.5 hover:bg-[var(--primary)]/15"
    >
      {icon}
      {children}
    </button>
  );
}