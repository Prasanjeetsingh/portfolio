import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { skills } from "../data/profile";
import { stagger, fadeUp, viewport } from "../lib/motion";

const MARQUEE = [
  "Java",
  "Spring Boot",
  "AWS",
  "DynamoDB",
  "SQS",
  "Distributed Systems",
  "React",
  "Microservices",
  "Google Guice",
  "Smithy",
  "JUnit",
  "Algorithms",
];

function Marquee() {
  return (
    <div className="relative mt-12 overflow-hidden border-y border-ink-800/70 py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
      <motion.div
        className="flex w-max gap-8"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 22 }}
      >
        {[...MARQUEE, ...MARQUEE].map((s, i) => (
          <span
            key={i}
            className="flex items-center gap-3 whitespace-nowrap font-heading text-2xl font-semibold text-ink-500"
          >
            {s}
            <span className="text-accent-soft">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="font-mono text-sm text-accent-soft">03 / skills</p>
        <h2 className="mt-2 font-heading text-3xl font-bold text-white md:text-4xl">
          Tools of the trade
        </h2>
      </Reveal>

      <Marquee />

      <motion.div
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {skills.map((group) => (
          <motion.div
            key={group.title}
            variants={fadeUp}
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-ink-800/70 bg-ink-900/40 p-6 transition-colors hover:border-accent/40"
          >
            <h3 className="font-heading text-lg font-semibold text-white">{group.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-ink-700/60 bg-ink-800/40 px-2.5 py-1 text-sm text-ink-300 transition-colors hover:border-accent-soft/60 hover:text-white"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
