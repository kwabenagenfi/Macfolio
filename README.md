<div align="center">
  <a href="https://macfolio-khaki.vercel.app/" target="_blank">
    <img src="public/readme/readme-hero.svg" alt="Macfolio — macOS-style portfolio by Kobe Kwabena Genfi" width="100%">
  </a>

  <h3>Macfolio — Kobe Kwabena Genfi</h3>
  <p>My portfolio as a macOS desktop. Drag the windows, open Finder, read the resume, empty Trash (it's already empty).</p>

  <p>
    <a href="https://macfolio-khaki.vercel.app/"><strong>Live Macfolio</strong></a> ·
    <a href="https://kwabehagenfi.com">kwabehagenfi.com</a> (main site) ·
    <a href="https://github.com/kwabenagenfi">GitHub</a> ·
    <a href="https://www.linkedin.com/in/kobe-kwabeha-genfi-a547182a3">LinkedIn</a>
  </p>
</div>

## Who I am

I'm Kobe. I build delivery systems — and I've run the route myself.

Founder of **Phomin** (Dec 2026): 4,500 deliveries completed by myself in 2026, dispatch/logistics algorithms, and the Mino delivery robot. Before that, Software Engineering Intern at **Walmart Global Tech** (Jun–Sep 2026, API Infrastructure + Delivery) and at **Fomena**, where AI search grew +54% (3,500 → 5,400). Focus: LLM token optimization and robotic ML inference. CS + Math at UC Cincinnati (2023–2028), dual-enrolled AI master's; UC Berkeley on hold while Phomin ships.

## Projects

1. **Mino Robot** — Phomin's delivery robot: LiDAR sensing, four hub wheels, heated sealed cargo, built toward Level 4 autonomy in defined operating areas. Robotic ML inference where latency, power, and safety are the constraints. CAD: [phomin-inc/mino-cad](https://github.com/phomin-inc/mino-cad)
2. **Dispatch/Logistics** — Dispatch, routing, batching, and ETA algorithms for Phomin. Sharper, more efficient logistical routes and combinations, one food delivery at a time, grounded in the 4,500 deliveries I ran myself in 2026.
3. **iMessage Instinct Agent** — Phomin's iMessage contact and dietary agent: a customer agent that knows the person, their food, and their order, built as a direct Instinct competitor, with guardrails mapped before scale.
4. **Inference Labs** — Born from the Instinct agent and LLM work: hands-on labs on token optimization, KV cache, decoding, batching, precision, and p99 latency. How models run fast, measured instead of guessed.
5. **College Radio** — My lead passion project: cross-platform playlist converter between Apple Music and Spotify, with local-event discovery and ticketing. React Native, Python parsing backend.
6. **ANIM** — Sports-recruiting platform work: athlete progress tracking plus ANIM Scout, a recruiter feed with save/watchlist profiles and direct messaging.

## What's in here

- macOS desktop in the browser: draggable, resizable windows (Finder, Safari, Photos, Terminal, Resume, Trash), magnifying Dock, dark mode, iOS-style layout on mobile
- Finder with real folders — Resume opens my actual resume PDF, Trash is empty
- GSAP welcome sequence and window animations, Zustand + Immer for window/app state

## Stack

React 19 · TypeScript · Vite · Tailwind CSS 4 · GSAP · Zustand · Immer · react-pdf · Lucide

## Run it

```bash
git clone https://github.com/kwabenagenfi/Macfolio.git
cd Macfolio
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).
