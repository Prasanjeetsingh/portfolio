import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, AlertCircle, Github, Linkedin, Mail, Code2 } from "lucide-react";
import Reveal from "./Reveal";
import { profile } from "../data/profile";

// Web3Forms access key. Get a free one at https://web3forms.com (enter your email,
// the key arrives instantly). Put it in a `.env` file as VITE_WEB3FORMS_KEY=...
const ACCESS_KEY =
  (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined) ??
  "REPLACE_WITH_YOUR_WEB3FORMS_ACCESS_KEY";

type Status = "idle" | "submitting" | "success" | "error";

const STARTERS = [
  { label: "💼 I have a role for you", text: "Hi Prashanjeet, we have a role that might be a great fit — " },
  { label: "🤝 Let's collaborate", text: "Hey Prashanjeet, I'd love to collaborate on " },
  { label: "👋 Just saying hi", text: "Hi Prashanjeet! I came across your portfolio and " },
];

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", ACCESS_KEY);
    data.append("subject", "New message from your portfolio ✨");
    data.append("from_name", "Portfolio Contact Form");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        form.reset();
        setMessage("");
      } else {
        setStatus("error");
        setError(json.message || "Something went wrong. Please email me directly.");
      }
    } catch {
      setStatus("error");
      setError("Network error. Please email me directly.");
    }
  };

  const socials = [
    { Icon: Github, href: profile.socials.github, label: "GitHub" },
    { Icon: Linkedin, href: profile.socials.linkedin, label: "LinkedIn" },
    { Icon: Code2, href: profile.socials.leetcode, label: "LeetCode" },
    { Icon: Mail, href: profile.socials.email, label: "Email" },
  ];

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <Reveal>
            <p className="font-mono text-sm text-accent-soft">05 / contact</p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-white md:text-5xl">
              Let&apos;s build
              <br />
              something solid.
            </h2>
            <p className="mt-5 max-w-md text-ink-400">
              Have a role, a project, or just want to talk distributed systems? Drop a
              message — it lands straight in my inbox.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <a
              href={profile.socials.email}
              className="mt-8 inline-block font-heading text-xl text-white underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent-soft"
            >
              {profile.email}
            </a>
            <div className="mt-6 flex gap-4">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-700 text-ink-400 transition-all hover:-translate-y-1 hover:border-accent-soft hover:text-white"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <div className="relative rounded-2xl border border-ink-800/70 bg-ink-900/40 p-6 md:p-8">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center gap-4 py-16 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 12 }}
                  >
                    <CheckCircle2 className="h-16 w-16 text-green-400" />
                  </motion.div>
                  <h3 className="font-heading text-xl font-semibold text-white">
                    Message sent!
                  </h3>
                  <p className="text-ink-400">
                    Thanks for reaching out — I&apos;ll get back to you soon.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-2 text-sm text-accent-soft hover:underline"
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={onSubmit}
                  className="space-y-5"
                >
                  {/* honeypot */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    className="hidden"
                    style={{ display: "none" }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  {/* one-tap starters */}
                  <div className="flex flex-wrap gap-2">
                    {STARTERS.map((s) => (
                      <motion.button
                        key={s.label}
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          setMessage(s.text);
                          (
                            document.querySelector(
                              "#contact textarea[name='message']"
                            ) as HTMLTextAreaElement | null
                          )?.focus();
                        }}
                        className="rounded-full border border-ink-700/70 bg-ink-800/40 px-3 py-1 text-xs text-ink-300 transition-colors hover:border-accent-soft/60 hover:text-white"
                      >
                        {s.label}
                      </motion.button>
                    ))}
                  </div>

                  <Field label="Name" name="name" type="text" placeholder="Your name" />
                  <Field
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                  />
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-ink-300">
                      Message
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me a bit about it..."
                      className="w-full resize-none rounded-lg border border-ink-700 bg-ink-950/60 px-4 py-3 text-white placeholder-ink-600 outline-none transition-colors focus:border-accent-soft focus:ring-1 focus:ring-accent-soft"
                    />
                  </div>

                  {status === "error" && (
                    <div className="flex items-center gap-2 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-300">
                      <AlertCircle className="h-4 w-4 flex-none" />
                      {error}
                    </div>
                  )}

                  <motion.button
                    type="submit"
                    disabled={status === "submitting"}
                    whileTap={{ scale: 0.97 }}
                    className="group flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 font-medium text-white shadow-[0_8px_30px_-6px] shadow-accent transition-colors hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "submitting" ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send message
                        <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type,
  placeholder,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-ink-300">{label}</label>
      <input
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="w-full rounded-lg border border-ink-700 bg-ink-950/60 px-4 py-3 text-white placeholder-ink-600 outline-none transition-colors focus:border-accent-soft focus:ring-1 focus:ring-accent-soft"
      />
    </div>
  );
}
