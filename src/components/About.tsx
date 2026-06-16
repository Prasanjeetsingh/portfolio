import { useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  animate,
} from "framer-motion";
import { useEffect, useState } from "react";
import { GraduationCap, MapPin, Check } from "lucide-react";
import Reveal from "./Reveal";
import { profile, education, highlights } from "../data/profile";
import { stagger, fadeUp, viewport } from "../lib/motion";

/** Counts a numeric value up when scrolled into view (keeps any suffix/decimals). */
function Stat({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    const match = value.match(/^([\d.]+)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }
    const target = parseFloat(match[1]);
    const suffix = match[2];
    const decimals = match[1].includes(".") ? 2 : 0;
    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v.toFixed(decimals) + suffix),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <div ref={ref} className="rounded-xl border border-ink-800/70 bg-ink-900/40 p-5">
      <div className="font-heading text-3xl font-bold text-white md:text-4xl">{display}</div>
      <div className="mt-1 text-sm text-ink-400">{label}</div>
    </div>
  );
}

/** Photo card that tilts in 3D toward the cursor. */
function TiltPhoto() {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const rotateX = useTransform(rx, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(ry, [-0.5, 0.5], ["-12deg", "12deg"]);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    rx.set((e.clientY - r.top) / r.height - 0.5);
    ry.set((e.clientX - r.left) / r.width - 0.5);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={viewport}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-sm"
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={reset}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative rounded-3xl"
      >
        {/* animated glow */}
        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-accent via-fuchsia-500 to-accent-soft opacity-50 blur-xl transition-opacity duration-500 group-hover:opacity-80" />
        <div className="relative overflow-hidden rounded-3xl border border-ink-700/60">
          <img
            src="/prasanjeet.jpg"
            alt={profile.name}
            className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div
            className="absolute bottom-4 left-4 right-4 flex items-center justify-between"
            style={{ transform: "translateZ(40px)" }}
          >
            <div>
              <div className="font-heading text-lg font-semibold text-white">
                {profile.name}
              </div>
              <div className="flex items-center gap-1 text-xs text-ink-300">
                <MapPin className="h-3 w-3" /> {profile.location}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="font-mono text-sm text-accent-soft">01 / about</p>
        <h2 className="mt-2 font-heading text-3xl font-bold text-white md:text-4xl">
          Engineer behind the systems
        </h2>
      </Reveal>

      <div className="mt-12 grid items-start gap-12 md:grid-cols-[1fr_1.3fr]">
        <TiltPhoto />

        <div>
          <Reveal>
            <p className="text-lg leading-relaxed text-ink-300">{profile.summary}</p>
          </Reveal>

          <motion.ul
            variants={stagger(0.06)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="mt-8 grid gap-3 sm:grid-cols-2"
          >
            {highlights.map((h) => (
              <motion.li
                key={h}
                variants={fadeUp}
                className="flex items-start gap-2.5 text-sm text-ink-300"
              >
                <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-accent/15 text-accent-soft">
                  <Check className="h-3 w-3" />
                </span>
                {h}
              </motion.li>
            ))}
          </motion.ul>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {profile.stats.map((s) => (
              <Stat key={s.label} value={s.value} label={s.label} />
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-10">
              <div className="mb-4 flex items-center gap-2 text-ink-200">
                <GraduationCap className="h-5 w-5 text-accent-soft" />
                <h3 className="font-heading text-lg font-semibold">Education</h3>
              </div>
              <div className="space-y-4">
                {education.map((e) => (
                  <div
                    key={e.school}
                    className="flex flex-col justify-between gap-1 rounded-xl border border-ink-800/70 bg-ink-900/40 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="font-medium text-white">{e.school}</div>
                      <div className="text-sm text-ink-400">{e.degree}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-sm text-accent-soft">{e.detail}</div>
                      <div className="text-xs text-ink-500">{e.period}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
