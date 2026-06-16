import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase } from "lucide-react";
import Reveal from "./Reveal";
import { experience } from "../data/profile";
import { fadeUp, viewport } from "../lib/motion";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.6", "end 0.7"],
  });
  // animated vertical line fill
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="font-mono text-sm text-accent-soft">02 / experience</p>
        <h2 className="mt-2 font-heading text-3xl font-bold text-white md:text-4xl">
          Where I&apos;ve shipped
        </h2>
      </Reveal>

      <div ref={ref} className="relative mt-12 pl-8 md:pl-10">
        {/* track */}
        <div className="absolute left-[7px] top-2 h-full w-px bg-ink-800 md:left-[11px]" />
        {/* animated fill */}
        <motion.div
          style={{ scaleY: lineScale }}
          className="absolute left-[7px] top-2 h-full w-px origin-top bg-gradient-to-b from-accent via-accent-soft to-fuchsia-500 md:left-[11px]"
        />

        <div className="space-y-10">
          {experience.map((job, i) => (
            <motion.div
              key={`${job.company}-${job.period}`}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              transition={{ delay: i * 0.05 }}
              className="relative"
            >
              {/* node */}
              <span
                className={`absolute -left-[33px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 md:-left-[37px] ${
                  job.current
                    ? "border-accent-soft bg-accent shadow-[0_0_16px_2px] shadow-accent"
                    : "border-ink-600 bg-ink-900"
                }`}
              >
                {job.current && (
                  <span className="absolute h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                )}
              </span>

              <div className="group rounded-2xl border border-ink-800/70 bg-ink-900/40 p-6 transition-all duration-300 hover:border-ink-700 hover:bg-ink-900/70">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 font-heading text-xl font-semibold text-white">
                    <Briefcase className="h-4 w-4 text-accent-soft" />
                    {job.role}
                  </h3>
                  <span className="font-mono text-xs text-ink-400">{job.period}</span>
                </div>
                <div className="mt-1 text-accent-soft">
                  {job.company}
                  <span className="text-ink-500"> · {job.location}</span>
                  {job.current && (
                    <span className="ml-2 rounded-full bg-green-500/15 px-2 py-0.5 text-xs text-green-400">
                      Current
                    </span>
                  )}
                </div>

                <ul className="mt-4 space-y-2">
                  {job.points.map((p, idx) => (
                    <li key={idx} className="flex gap-2 text-sm text-ink-300">
                      <span className="mt-2 h-1 w-1 flex-none rounded-full bg-accent-soft" />
                      {p}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2">
                  {job.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-ink-700/70 bg-ink-800/50 px-2 py-1 font-mono text-xs text-ink-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
