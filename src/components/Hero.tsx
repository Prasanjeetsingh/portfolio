import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, Code2 } from "lucide-react";
import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight";
import { Card } from "@/components/ui/card";
import ErrorBoundary from "./ErrorBoundary";
import { profile } from "../data/profile";
import { letter, stagger } from "../lib/motion";

/**
 * Premium animated orb — used on mobile (instead of the heavy 3D scene) and as
 * the WebGL fallback. All transform/opacity animations → smooth on phones.
 */
function SceneFallback() {
  const orbit = (size: number, count: number, dur: number, dir = 1, color = "bg-accent-soft") =>
    Array.from({ length: count }).map((_, i) => {
      const angle = (i / count) * 360;
      return (
        <motion.span
          key={`${size}-${i}`}
          className={`absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full ${color} shadow-[0_0_8px_currentColor]`}
          style={{ translateX: "-50%", translateY: "-50%" }}
          animate={{
            x: [
              Math.cos((angle * Math.PI) / 180) * size,
              Math.cos(((angle + 360 * dir) * Math.PI) / 180) * size,
            ],
            y: [
              Math.sin((angle * Math.PI) / 180) * size,
              Math.sin(((angle + 360 * dir) * Math.PI) / 180) * size,
            ],
          }}
          transition={{ repeat: Infinity, duration: dur, ease: "linear" }}
        />
      );
    });

  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
      {/* spinning conic glow */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 14, ease: "linear" }}
        className="absolute h-72 w-72 rounded-full opacity-60 blur-2xl"
        style={{
          background:
            "conic-gradient(from 0deg, #2563eb, #a855f7, #2563eb00, #3b82f6, #2563eb)",
        }}
      />
      {/* rotating rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
        className="absolute h-72 w-72 rounded-full border border-dashed border-accent/30"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 26, ease: "linear" }}
        className="absolute h-56 w-56 rounded-full border border-fuchsia-500/25"
      />
      {/* orbiting particles */}
      {orbit(144, 6, 16, 1, "bg-accent-soft")}
      {orbit(110, 4, 22, -1, "bg-fuchsia-400")}
      {/* pulsing core */}
      <motion.div
        animate={{ scale: [1, 1.14, 1], opacity: [0.55, 0.95, 0.55] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute h-40 w-40 rounded-full bg-gradient-to-tr from-accent via-accent-soft to-fuchsia-500 blur-2xl"
      />
      <motion.span
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="relative font-mono text-2xl font-bold text-white"
      >
        {"</>"}
      </motion.span>
    </div>
  );
}

const ROLES = [
  "SDE II @ Amazon",
  "Full-Stack Developer",
  "Backend + React",
  "Java · Spring Boot · AWS · React",
];

function useTypewriter(words: string[], speed = 90, pause = 1600) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[i % words.length];
    let timeout: number;

    if (!deleting && text === current) {
      timeout = window.setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setI((p) => p + 1);
    } else {
      timeout = window.setTimeout(
        () => {
          setText((prev) =>
            deleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1)
          );
        },
        deleting ? speed / 2 : speed
      );
    }
    return () => window.clearTimeout(timeout);
  }, [text, deleting, i, words, speed, pause]);

  return text;
}

/** Button that subtly leans toward the cursor. */
function MagneticButton({
  children,
  href,
  primary,
  className = "",
}: {
  children: React.ReactNode;
  href: string;
  primary?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.3);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.4);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={`${
        primary
          ? "group bg-accent text-white shadow-[0_8px_30px_-6px] shadow-accent hover:bg-accent-soft"
          : "border border-ink-700 text-ink-200 hover:border-ink-500 hover:text-white"
      } inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-medium transition-colors ${className}`}
    >
      {children}
    </motion.a>
  );
}

export default function Hero() {
  const typed = useTypewriter(ROLES);
  const words = profile.name.split(" ");

  return (
    <section id="top" className="relative mx-auto max-w-6xl px-6 pt-28 pb-12 md:pt-36">
      <Card className="relative h-auto overflow-hidden border-ink-800/70 bg-black/[0.55] md:h-[560px]">
        <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="#3b82f6" />

        <div className="flex flex-col md:flex-row md:h-full">
          {/* Left content */}
          <div className="relative z-10 flex flex-1 flex-col justify-center p-8 md:p-12">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-ink-700/80 bg-ink-900/60 px-3 py-1 font-mono text-xs text-ink-300"
            >
              <span className="relative flex h-2 w-2 flex-none">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              <span className="truncate">
                Available for opportunities
                <span className="hidden sm:inline"> · {profile.location}</span>
              </span>
            </motion.span>

            <motion.h1
              variants={stagger(0.04)}
              initial="hidden"
              animate="show"
              className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-7xl"
              style={{ perspective: 600 }}
              aria-label={profile.name}
            >
              {words.map((word, wi) => (
                <span
                  key={wi}
                  className={`inline-block whitespace-nowrap ${
                    wi < words.length - 1 ? "mr-[0.25em]" : ""
                  }`}
                >
                  {word.split("").map((c, ci) => (
                    <motion.span key={ci} variants={letter} className="inline-block">
                      {c}
                    </motion.span>
                  ))}
                </span>
              ))}
            </motion.h1>

            <div className="mt-4 h-8 font-mono text-lg text-accent-soft md:text-xl">
              {typed}
              <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-accent-soft align-middle">
                &nbsp;
              </span>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="mt-6 max-w-md text-ink-400"
            >
              Full-stack engineer at Amazon — I build distributed backend systems in
              Java &amp; Spring Boot and the React front-ends on top, shipping reliable
              features end-to-end in production.
            </motion.p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <MagneticButton href="#work" primary className="w-full sm:w-auto">
                View my work
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </MagneticButton>
              <MagneticButton href="#contact" className="w-full sm:w-auto">
                Get in touch
              </MagneticButton>
            </div>

            <div className="mt-8 flex items-center gap-4">
              {[
                { Icon: Github, href: profile.socials.github, label: "GitHub" },
                { Icon: Linkedin, href: profile.socials.linkedin, label: "LinkedIn" },
                { Icon: Code2, href: profile.socials.leetcode, label: "LeetCode" },
                { Icon: Mail, href: profile.socials.email, label: "Email" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="-m-1.5 inline-block p-1.5 text-ink-500 transition-colors hover:-translate-y-0.5 hover:text-white"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: interactive 3D scene */}
          <div className="relative min-h-[320px] flex-1 md:min-h-0">
            {/* Interactive 3D robot on all screen sizes; the animated orb is a
                fallback only when WebGL is unavailable. */}
            <ErrorBoundary fallback={<SceneFallback />}>
              <SplineScene
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="h-full w-full"
              />
            </ErrorBoundary>
            {/* fade the scene into the card on the left edge */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black/60 to-transparent md:block hidden" />
          </div>
        </div>
      </Card>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="mt-8 flex justify-center"
      >
        <motion.a
          href="#about"
          aria-label="Scroll down"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="text-ink-500 hover:text-white"
        >
          <ArrowDown className="h-5 w-5" />
        </motion.a>
      </motion.div>
    </section>
  );
}
