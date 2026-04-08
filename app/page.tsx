"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type LineKind = "system" | "command" | "output";

type Line = {
  id: number;
  kind: LineKind;
  text: string;
};

let nextId = 1;
const makeLine = (kind: LineKind, text: string): Line => ({ id: nextId++, kind, text });

const HELP_TEXT = `Available commands:

about        - About me
quick        - Quick info
journey      - Academic journey
education    - Education summary
focus        - Current focus
skills       - Skills overview
projects     - Featured projects
experience   - Roles & responsibilities
certs        - Certificates & recognition
connect      - Contact and social links
contact      - Contact info
whoami       - Quick identity
clear        - Clear terminal`;

const COMMAND_OUTPUTS: Record<string, string> = {
  help: HELP_TEXT,
  whoami: `Md Obaidullah Bin Taher
Researcher
Master's in Computer Science @ Tiangong University`,
  about: `Md Obaidullah Bin Taher
Computer Science Graduate Student & AI Researcher

Passionate about technology, driven by curiosity. I specialize in artificial intelligence, machine learning, and full-stack development - building intelligent systems that solve real-world problems.

Hello! I'm a dedicated Computer Science graduate student at Tiangong University in Tianjin, China. My journey began with curiosity about how machines learn and adapt, leading me to specialize in AI and ML.

I've built a strong foundation in Python, C/C++, and JavaScript, with a focus on intelligent systems and full-stack web applications.`,
  quick: `Quick Info

Full Name   : Md Obaidullah Bin Taher
Location    : Tianjin, China
Institution : Tiangong University
Degree      : Master's in Computer Science
Focus Areas : AI/ML, Full-Stack Development
Languages   : English, Bengali, Mandarin (Basic)`,
  journey: `Academic Journey

2023 - Present | In Progress
Master's · Computer Science
Tiangong University, Tianjin, China
Computer vision & pattern recognition, deep learning.
Tags: CSC Scholarship · CVPR Research · AI/ML Focus

2019 - 2023 | Completed
Bachelor's · Computer Science & Technology
Tiangong University, Tianjin, China
CS fundamentals, algorithms, software engineering.
Tags: Academic Excellence · Dean's List · Software Projects

2015 - 2017 | Completed
High School · Science
Chittagong Engineering University S&C, Bangladesh
Tags: Science Excellence · Math Competition · Physics Olympiad`,
  education: `Education

Master's Degree
Computer Science
Tiangong University, China

Bachelor's Degree
Computer Science and Technology
Tiangong University, China

High School (Science)
Chittagong Engineering University S&C
Chittagong, Bangladesh

Secondary (SSC)
Chittagong Engineering University S&C
Chittagong, Bangladesh

Primary (PSC)
Nazarer Tilla Abdul Aziz Govt. Primary
Rangunia, Bangladesh`,
  focus: `Current Focus

Master's in Computer Science at Tiangong University - AI, machine learning, computer vision. Research in deep learning and pattern recognition for real-world applications.

Computer Vision · Deep Learning · ML · Pattern Recognition · Neural Networks`,
  skills: `Skills

Python · TensorFlow · PyTorch · OpenCV · React · Node.js · MongoDB · JavaScript · Express · C++ · Git · Linux · SQL

AI & ML
Technologies: Python, TensorFlow, PyTorch, OpenCV, Scikit-learn
Proven: AILAB Research · Document Scanner · Shanghai-Lingang Cup

Full-Stack
Technologies: React, Node.js, MongoDB, Express, JavaScript
Proven: Sam Motors · Sam Hospital · Sam Travel

Systems
Technologies: Git, Linux, C/C++, SQL, VS Code`,
  projects: `Projects

[1] Syncora - Real-Time Chat (Web Application · 2026)
Production-grade full-stack chat with Socket.io, @mentions, typing indicators, read receipts, notifications, JWT auth, rate limiting, XSS protection.
Tech: Next.js 14, Socket.io, MongoDB, Express, Zustand, JWT

[2] Ledger - Personal Expense Tracker (Web Application · 2026)
Premium full-stack expense tracker with auth, recurring expenses, budget limits, charts & analytics, CSV/PDF export.
Tech: Next.js 14, MongoDB, NextAuth.js, Recharts, Tailwind CSS, Resend

[3] Color Picker - Image Color Analysis Tool (Desktop Application · 2025)
Python tool for image color analysis with magnification, zoom, and precise color selection.
Tech: Python, Tkinter, Image Processing, Color Analysis, OpenCV`,
  experience: `Experience

Researcher | Current
AILAB
2023 - Present
Tiangong University

Manager | Current
Tiangong University International Dormitory
2023 - Present
Tiangong University

Admissions Assistant | Current
Tiangong University Admission Office
2023 - Present
Tiangong University

Program Host and Coordinator | Active
Event Coordination`,
  certs: `Certificates & Recognition

Future Voice Hub
Type: Professional

Shanghai-Lingang Cup AI Global Innovation Competition
Issuer: Fudan University
Type: International

Certificate of Honor for CSC
Issuer: China Scholarship Council
Type: National

President Recognition
Issuer: Tiangong University
Type: Institutional

Administration Recognition
Issuer: Tiangong University
Type: Institutional

Director of Office of Student Life
Issuer: Tiangong University
Type: Institutional

Dormitory Excellence
Issuer: Tiangong University
Type: Institutional

Best Room in the Dormitory
Issuer: Tiangong University
Type: Institutional

HackerRank JavaScript (Intermediate)
Issuer: HackerRank
Type: Professional

HackerRank Problem Solving (Basic)
Issuer: HackerRank
Type: Professional

HackerRank Problem Solving (Intermediate)
Issuer: HackerRank
Type: Professional

HackerRank Python (Basic)
Issuer: HackerRank
Type: Professional`,
  connect: `Let's Connect

Ideas, collaborations, or a simple hello - I'd love to hear from you.

Reach out anytime
Whether you have a project idea, want to discuss AI research, collaborate on software, or just say hi - drop a line. I'm always open to meaningful conversations.

Send an email
Email     : sameerbintaher@gmail.com
Phone     : +86 159 0221 9914
Location  : Tiangong University, Tianjin, China
Response  : Usually within 24 hours

Social
GitHub · LinkedIn · Instagram · Twitter`,
  contact: `Contact

GitHub   : github.com/sameerbintaher
LinkedIn : linkedin.com/in/sameer
Email    : sameerbintaher@gmail.com
Phone    : +86 159 0221 9914`,
};

const COMMAND_LIST = [
  "help",
  "whoami",
  "about",
  "quick",
  "journey",
  "education",
  "focus",
  "skills",
  "projects",
  "experience",
  "certs",
  "connect",
  "contact",
  "clear",
];

const QUICK_COMMANDS = [
  "whoami",
  "about",
  "education",
  "skills",
  "projects",
  "experience",
  "certs",
  "connect",
  "help",
];

const BOOT_LINES = [
  "Booting SameerOS Core...",
  "Loading AILAB profile modules...",
  "Warming neural interface...",
  "Terminal matrix ready.",
];

export default function Page() {
  const [lines, setLines] = useState<Line[]>([
    makeLine("system", "Landing Screen"),
    makeLine("system", "SameerOS v1.0.0"),
    makeLine("system", "Copyright (C) 2026 Md Obaidullah Bin Taher"),
  ]);
  const [input, setInput] = useState("");
  const [ready, setReady] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [activeSuggestion, setActiveSuggestion] = useState(0);
  const [clock, setClock] = useState("00:00:00");

  const screenRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timers = BOOT_LINES.map((line, idx) =>
      setTimeout(() => setLines((prev) => [...prev, makeLine("system", line)]), 380 * (idx + 1)),
    );

    const done = setTimeout(() => {
      setLines((prev) => [
        ...prev,
        makeLine("system", ""),
        makeLine("system", "Type 'help' to see available commands."),
      ]);
      setReady(true);
      inputRef.current?.focus();
    }, 380 * (BOOT_LINES.length + 1));

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(done);
    };
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      const d = new Date();
      setClock([d.getHours(), d.getMinutes(), d.getSeconds()].map((x) => String(x).padStart(2, "0")).join(":"));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    screenRef.current?.scrollTo({ top: screenRef.current.scrollHeight, behavior: "smooth" });
  }, [lines]);

  const suggestions = useMemo(() => {
    const q = input.trim().toLowerCase();
    if (!q) return [];
    return COMMAND_LIST.filter((c) => c.startsWith(q)).slice(0, 6);
  }, [input]);

  const runCommand = (raw: string) => {
    const command = raw.trim();
    if (!command) return;

    const key = command.toLowerCase();
    setHistory((prev) => [command, ...prev]);
    setHistoryIndex(-1);

    if (key === "clear") {
      setLines([]);
      return;
    }

    const output = COMMAND_OUTPUTS[key] ?? `Command not found: ${command}
Try 'help'.`;
    setLines((prev) => [...prev, makeLine("system", ""), makeLine("command", command), makeLine("output", output)]);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#02050d] text-[#e6fff4]">
      <div className="hud-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-[28rem] w-[28rem] rounded-full bg-fuchsia-600/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl" />
      </div>

      <div className="relative mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 gap-4 p-4 md:grid-cols-[320px_1fr] md:p-8">
        <aside className="glass-card clip-corner rounded-2xl p-5">
          <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-300/90">Research Node</p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight text-white">
            Md Obaidullah
            <br />
            Bin Taher
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-emerald-100/85">
            Master's in Computer Science @ Tiangong University. Building intelligent systems and
            full-stack apps.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-2 text-xs">
            <InfoPill k="Focus" v="AI/ML" />
            <InfoPill k="Field" v="CV" />
            <InfoPill k="Stack" v="MERN" />
            <InfoPill k="Mode" v="Research" />
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {["AI", "Computer Vision", "Deep Learning", "MERN", "Open Source"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-cyan-300/30 bg-cyan-400/10 px-2.5 py-1 text-[11px] text-cyan-100"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-emerald-300/20 bg-black/25 p-3 text-xs text-emerald-100/80">
            <p className="uppercase tracking-wider text-emerald-300/80">Tip</p>
            <p className="mt-1">Use <span className="text-cyan-200">education</span> to see the full academic profile.</p>
          </div>
        </aside>

        <section className="glass-card clip-corner overflow-hidden rounded-2xl">
          <header className="border-b border-white/10 px-4 py-3 md:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400" />
              <span className="h-3 w-3 rounded-full bg-amber-300" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
              <div className="ml-2 rounded-md border border-white/15 bg-black/30 px-2 py-1 text-xs text-cyan-100">
                terminal-portfolio
              </div>
              <div className="ml-auto rounded-md border border-cyan-300/25 bg-cyan-500/10 px-2 py-1 text-[11px] text-cyan-100">
                {COMMAND_LIST.length} commands
              </div>
              <div className="rounded-md border border-emerald-300/25 bg-emerald-500/10 px-2 py-1 text-[11px] text-emerald-100">
                {clock}
              </div>
            </div>
          </header>

          <div className="border-b border-white/10 px-4 py-3 md:px-6">
            <div className="flex flex-wrap gap-2">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => {
                    runCommand(cmd);
                    inputRef.current?.focus();
                  }}
                  className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-emerald-100 transition hover:border-cyan-300/40 hover:bg-cyan-400/10"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="crt-scanlines pointer-events-none absolute inset-0 z-10 opacity-20" />
            <div
              ref={screenRef}
              className="h-[62vh] overflow-y-auto bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.08),transparent_45%)] px-4 py-4 md:px-6"
            >
              {lines.map((line) => (
                <div key={line.id} className="mb-2 whitespace-pre-wrap text-sm leading-relaxed">
                  {line.kind === "command" ? (
                    <div className="flex gap-2 text-cyan-300">
                      <span className="text-emerald-300">sameer@ai:~$</span>
                      <span>{line.text}</span>
                    </div>
                  ) : line.kind === "output" ? (
                    <div className="rounded-md border border-emerald-200/10 bg-black/35 px-3 py-2 text-emerald-50/90 shadow-[0_0_0_1px_rgba(16,185,129,0.06)]">
                      {line.text}
                    </div>
                  ) : (
                    <div className="text-emerald-200/80">{line.text}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <footer className="border-t border-white/10 px-4 py-3 md:px-6">
            <div className="relative">
              {suggestions.length > 0 && (
                <div className="absolute bottom-[calc(100%+8px)] left-0 right-0 rounded-lg border border-cyan-300/25 bg-[#071021]/95 p-1 backdrop-blur">
                  {suggestions.map((item, idx) => (
                    <button
                      key={item}
                      type="button"
                      className={`flex w-full items-center justify-between rounded-md px-2 py-1 text-left text-xs ${
                        idx == activeSuggestion
                          ? "bg-cyan-400/20 text-cyan-100"
                          : "text-emerald-100/80 hover:bg-cyan-400/10"
                      }`}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        setInput(item);
                        setActiveSuggestion(0);
                        inputRef.current?.focus();
                      }}
                    >
                      <span>{item}</span>
                      <span className="text-[10px] text-cyan-200/70">tab</span>
                    </button>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-2 rounded-lg border border-emerald-200/20 bg-black/30 px-3 py-2">
                <span className="text-emerald-300">sameer@ai:~$</span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    setActiveSuggestion(0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      runCommand(input);
                      setInput("");
                      setActiveSuggestion(0);
                      return;
                    }

                    if (e.key === "Tab" && suggestions.length > 0) {
                      e.preventDefault();
                      setInput(suggestions[activeSuggestion] ?? suggestions[0]);
                      return;
                    }

                    if (e.key === "ArrowUp") {
                      if (suggestions.length > 0) {
                        e.preventDefault();
                        setActiveSuggestion((prev) => (prev - 1 + suggestions.length) % suggestions.length);
                        return;
                      }
                      e.preventDefault();
                      const next = Math.min(historyIndex + 1, history.length - 1);
                      if (next >= 0) {
                        setHistoryIndex(next);
                        setInput(history[next]);
                      }
                      return;
                    }

                    if (e.key === "ArrowDown") {
                      if (suggestions.length > 0) {
                        e.preventDefault();
                        setActiveSuggestion((prev) => (prev + 1) % suggestions.length);
                        return;
                      }
                      e.preventDefault();
                      const next = Math.max(historyIndex - 1, -1);
                      setHistoryIndex(next);
                      setInput(next == -1 ? "" : history[next]);
                    }
                  }}
                  spellCheck={false}
                  autoFocus={ready}
                  disabled={!ready}
                  placeholder={ready ? "Type a command..." : "Booting terminal..."}
                  className="w-full bg-transparent text-sm text-emerald-50 outline-none placeholder:text-emerald-200/40 disabled:cursor-not-allowed"
                />
                <span aria-hidden className="crt-cursor h-4 w-[8px] rounded-[1px] bg-cyan-300/90" />
              </div>
            </div>
          </footer>
        </section>
      </div>

      <style jsx global>{`
        * {
          scrollbar-width: thin;
          scrollbar-color: rgba(56, 189, 248, 0.45) rgba(5, 12, 24, 0.55);
        }
        *::-webkit-scrollbar {
          width: 10px;
          height: 10px;
        }
        *::-webkit-scrollbar-track {
          background: linear-gradient(180deg, rgba(5, 12, 24, 0.72), rgba(2, 6, 12, 0.72));
          border-left: 1px solid rgba(56, 189, 248, 0.12);
        }
        *::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, rgba(34, 211, 238, 0.65), rgba(16, 185, 129, 0.55));
          border: 2px solid rgba(3, 8, 18, 0.9);
          border-radius: 999px;
          box-shadow: 0 0 10px rgba(34, 211, 238, 0.25);
        }
        *::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, rgba(34, 211, 238, 0.88), rgba(16, 185, 129, 0.78));
          box-shadow: 0 0 12px rgba(34, 211, 238, 0.4);
        }
        *::-webkit-scrollbar-corner {
          background: rgba(5, 12, 24, 0.7);
        }
        .glass-card {
          border: 1px solid rgba(94, 234, 212, 0.18);
          background: linear-gradient(180deg, rgba(11, 18, 32, 0.82), rgba(6, 12, 24, 0.72));
          backdrop-filter: blur(14px);
          box-shadow: 0 20px 80px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.04);
        }
        .clip-corner {
          clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%);
        }
        .hud-grid {
          background-image: linear-gradient(rgba(148, 163, 184, 0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 163, 184, 0.06) 1px, transparent 1px);
          background-size: 32px 32px;
          mask-image: radial-gradient(circle at center, black 20%, transparent 85%);
        }
        .crt-scanlines {
          background: repeating-linear-gradient(
            to bottom,
            rgba(255, 255, 255, 0.025) 0px,
            rgba(255, 255, 255, 0.025) 1px,
            rgba(0, 0, 0, 0.08) 2px,
            rgba(0, 0, 0, 0.08) 3px
          );
          animation: scanMove 8s linear infinite;
        }
        @keyframes scanMove {
          from {
            background-position: 0 0;
          }
          to {
            background-position: 0 10px;
          }
        }
        .crt-cursor {
          animation: cursorBlink 1s steps(1, end) infinite;
        }
        @keyframes cursorBlink {
          0%,
          45% {
            opacity: 1;
          }
          50%,
          100% {
            opacity: 0.15;
          }
        }
      `}</style>
    </main>
  );
}

function InfoPill({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-lg border border-emerald-200/10 bg-black/25 px-3 py-2">
      <p className="text-[10px] uppercase tracking-wider text-emerald-300/70">{k}</p>
      <p className="mt-1 text-xs text-emerald-100">{v}</p>
    </div>
  );
}
