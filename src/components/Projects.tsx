import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { projects, type Project } from "../data/profile";
import { stagger, fadeUp, viewport } from "../lib/motion";

function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);

  // cursor position for the radial spotlight
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  // tilt
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });
  const rotateX = useTransform(rx, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(ry, [-0.5, 0.5], ["-6deg", "6deg"]);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
    rx.set((e.clientY - r.top) / r.height - 0.5);
    ry.set((e.clientX - r.left) / r.width - 0.5);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mx}px ${my}px, rgba(37,99,235,0.18), transparent 75%)`;

  return (
    <motion.article
      variants={fadeUp}
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink-800/70 bg-ink-900/40 p-6 transition-colors hover:border-accent/40"
    >
      {/* cursor spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlight }}
      />
      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-start justify-between">
          <span className="rounded-md bg-accent/10 px-2 py-1 font-mono text-xs text-accent-soft">
            {project.context}
          </span>
          <ArrowUpRight className="h-5 w-5 text-ink-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-soft" />
        </div>

        <h3 className="mt-4 font-heading text-xl font-semibold text-white">
          {project.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-400">{project.blurb}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded border border-ink-700/60 px-2 py-0.5 font-mono text-[11px] text-ink-400"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="font-mono text-sm text-accent-soft">04 / work</p>
        <h2 className="mt-2 font-heading text-3xl font-bold text-white md:text-4xl">
          Selected projects
        </h2>
        <p className="mt-3 max-w-xl text-ink-400">
          A mix of production systems at Amazon and applied ML / full-stack work from
          earlier roles and university.
        </p>
      </Reveal>

      <motion.div
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        style={{ perspective: 1200 }}
      >
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </motion.div>
    </section>
  );
}
