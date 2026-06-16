import { profile, achievements } from "../data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-ink-800/70 bg-ink-950/60">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center">
          {achievements.map((a) => (
            <span key={a} className="font-mono text-xs text-ink-500">
              {a}
            </span>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-ink-800/60 pt-6 sm:flex-row">
          <span className="font-mono text-sm text-ink-500">
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span className="text-xs text-ink-600">
            Built with React, Tailwind, framer-motion &amp; a Spline 3D scene.
          </span>
        </div>
      </div>
    </footer>
  );
}
