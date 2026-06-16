# Prasanjeet Singh — Portfolio

Animated personal site built with **React + TypeScript + Vite + Tailwind CSS v4 + Framer Motion**,
featuring an interactive 3D Spline scene, a WebGL plasma shader background, scroll-reveal
animations, magnetic buttons, 3D-tilt cards, and a contact form that emails submissions directly
to your inbox.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

## Contact form → email (one manual step)

The form uses [Web3Forms](https://web3forms.com) (free, no backend, works on any host).

1. Go to https://web3forms.com and enter your email (`prasanjeetsingh079@gmail.com`).
2. You'll instantly receive an **Access Key**.
3. Copy `.env.example` to `.env` and paste it:
   ```
   VITE_WEB3FORMS_KEY=your-access-key-here
   ```
   (When deploying, add the same env var in your host's dashboard.)

Every submission then lands in your Gmail. The key is public/safe to expose in frontend code.

## Deploy

Pure static site — works anywhere. Configs are included for the two easiest options:

- **Vercel** (recommended): import the repo, it auto-detects Vite. `vercel.json` handles routing.
  Add `VITE_WEB3FORMS_KEY` under Project → Settings → Environment Variables.
- **Netlify**: `netlify.toml` + `public/_redirects` are set up. Add the env var under Site settings.
- Cloudflare Pages / GitHub Pages also work (set build = `npm run build`, output = `dist`).

## Editing your content

Everything is data-driven — edit **`src/data/profile.ts`** (summary, experience, skills, projects,
education, achievements, highlights, social links). No component changes needed for normal updates.

Your photo lives at `public/prasanjeet.jpg`. The 3D scene URL is in `src/components/Hero.tsx`.
If a visitor's browser can't run WebGL, the 3D scene gracefully falls back to an animated orb.
