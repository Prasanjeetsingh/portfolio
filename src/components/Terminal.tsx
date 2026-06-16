import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { profile, experience, skills, projects } from "../data/profile";

type Line = { type: "in" | "out" | "sys"; text: string };

const PROMPT = "visitor@prashanjeet:~$";

const HELP = [
  "Available commands:",
  "  help        – show this list",
  "  whoami      – who is Prashanjeet?",
  "  skills      – tech I work with",
  "  experience  – where I've worked",
  "  projects    – things I've built",
  "  socials     – find me online",
  "  hire        – 📨 let's work together",
  "  contact     – jump to the message form",
  "  clear       – clear the screen",
];

function scrollToContact() {
  const el = document.getElementById("contact");
  el?.scrollIntoView({ behavior: "smooth" });
  window.setTimeout(() => {
    (document.querySelector("#contact input[name='name']") as HTMLInputElement | null)?.focus();
  }, 700);
}

function run(cmd: string): { lines: string[]; action?: () => void } {
  const c = cmd.trim().toLowerCase();
  switch (c) {
    case "":
      return { lines: [] };
    case "help":
      return { lines: HELP };
    case "whoami":
    case "about":
      return {
        lines: [
          `${profile.name} — ${profile.role}`,
          `📍 ${profile.location}`,
          "",
          "Full-stack engineer: distributed backends in Java/Spring Boot",
          "+ React front-ends, shipped end-to-end. Type 'hire' to talk.",
        ],
      };
    case "skills":
      return {
        lines: skills.map((g) => `${g.title.padEnd(20)} ${g.items.join(", ")}`),
      };
    case "experience":
    case "exp":
      return {
        lines: experience.map(
          (e) => `${e.period.padEnd(20)} ${e.role} @ ${e.company}`
        ),
      };
    case "projects":
    case "ls":
      return { lines: projects.map((p, i) => `${String(i + 1).padStart(2, "0")}. ${p.title}`) };
    case "socials":
    case "links":
      return {
        lines: [
          `github    ${profile.socials.github}`,
          `linkedin  ${profile.socials.linkedin}`,
          `leetcode  ${profile.socials.leetcode}`,
          `email     ${profile.email}`,
        ],
      };
    case "hire":
    case "contact":
    case "email":
    case "message":
      return {
        lines: ["📨 Opening the message form — talk to you soon!"],
        action: scrollToContact,
      };
    case "clear":
    case "cls":
      return { lines: ["__CLEAR__"] };
    case "sudo":
      return { lines: ["Nice try 😄 — but you already have full access. Type 'help'."] };
    case "ls -la":
      return { lines: ["total 🔥 — type 'projects' to see the good stuff."] };
    default:
      return { lines: [`command not found: ${cmd} — type 'help' for options`] };
  }
}

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { type: "sys", text: "Welcome! This is an interactive shell — type a command." },
    { type: "sys", text: "Try: help, skills, projects … or 'hire' to reach me." },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIndex, setHIndex] = useState(-1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  const submit = (raw: string) => {
    const entry: Line = { type: "in", text: raw };
    const { lines: out, action } = run(raw);
    if (out[0] === "__CLEAR__") {
      setLines([]);
    } else {
      setLines((prev) => [...prev, entry, ...out.map((t) => ({ type: "out" as const, text: t }))]);
    }
    if (raw.trim()) setHistory((h) => [raw, ...h]);
    setHIndex(-1);
    setValue("");
    action?.();
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") submit(value);
    else if (e.key === "ArrowUp") {
      e.preventDefault();
      const ni = Math.min(hIndex + 1, history.length - 1);
      if (history[ni] !== undefined) {
        setHIndex(ni);
        setValue(history[ni]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const ni = hIndex - 1;
      setHIndex(ni);
      setValue(ni >= 0 ? history[ni] : "");
    }
  };

  const quick = ["help", "skills", "projects", "hire"];

  return (
    <section id="playground" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="font-mono text-sm text-accent-soft">06 / playground</p>
        <h2 className="mt-2 font-heading text-3xl font-bold text-white md:text-4xl">
          Talk to my terminal
        </h2>
        <p className="mt-3 max-w-xl text-ink-400">
          A real interactive shell. Type a command (or tap a chip) — run{" "}
          <code className="rounded bg-ink-800/70 px-1.5 py-0.5 font-mono text-accent-soft">
            hire
          </code>{" "}
          when you&apos;re ready to talk.
        </p>
      </Reveal>

      <Reveal delay={0.05}>
        <div
          onClick={() => inputRef.current?.focus()}
          className="mt-8 overflow-hidden rounded-xl border border-ink-800/80 bg-ink-950/80 shadow-2xl"
        >
          {/* title bar */}
          <div className="flex items-center gap-2 border-b border-ink-800/80 bg-ink-900/70 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-red-500/80" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
            <span className="h-3 w-3 rounded-full bg-green-500/80" />
            <span className="ml-2 font-mono text-xs text-ink-500">bash — prashanjeet</span>
          </div>

          {/* body */}
          <div
            ref={bodyRef}
            className="h-72 overflow-y-auto p-4 font-mono text-sm leading-relaxed"
          >
            {lines.map((l, i) => (
              <div
                key={i}
                className={
                  l.type === "in"
                    ? "text-white"
                    : l.type === "sys"
                    ? "text-ink-500"
                    : "whitespace-pre-wrap text-ink-300"
                }
              >
                {l.type === "in" && <span className="text-accent-soft">{PROMPT} </span>}
                {l.text}
              </div>
            ))}

            {/* live input line */}
            <div className="flex items-center">
              <span className="flex-none text-accent-soft">{PROMPT}&nbsp;</span>
              <input
                ref={inputRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={onKey}
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
                aria-label="terminal input"
                className="w-full flex-1 bg-transparent text-white caret-accent-soft outline-none"
              />
            </div>
          </div>

          {/* quick chips */}
          <div className="flex flex-wrap gap-2 border-t border-ink-800/80 bg-ink-900/40 px-4 py-3">
            {quick.map((q) => (
              <motion.button
                key={q}
                whileTap={{ scale: 0.94 }}
                onClick={(e) => {
                  e.stopPropagation();
                  submit(q);
                }}
                className="rounded-md border border-ink-700/70 bg-ink-800/50 px-2.5 py-1 font-mono text-xs text-ink-300 transition-colors hover:border-accent-soft/60 hover:text-white"
              >
                {q}
              </motion.button>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
