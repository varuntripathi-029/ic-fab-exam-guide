# IC Fab Exam Crash Guide

An interactive exam-prep website for an IC Fabrication course (crystals, cleanroom, deposition, lithography, etching, metallization, nMOS/CMOS, packaging, next-gen tech). Written with a dose of Gen Z humour.

**Live site:** https://varuntripathi-029.github.io/ic-fab-exam-guide/

## What's inside

- **Study:** 13 chapters, 31 flowcharts, 99 flashcards, 62 quiz questions. Every chapter has a "Giga-chad mindset" box, "Don't get cooked" exam traps, and a vibe check
- **Slide figures:** 97 diagrams from the course PDFs, placed under the topic they explain; click any to zoom
- **Flashcards** with a 3D flip, keyboard shortcuts and chapter filters
- **Quiz** with instant feedback and an explanation for every answer
- **Progress** tracker for the 16-hour plan, saved in your browser
- a scroll-tracking rail of the fab stages (crystal → wafer → clean → layers → pattern → etch → dope → metal → package)

## Built with

- React 19 + TypeScript + Vite
- [React Bits](https://reactbits.dev) components: SplitText, BlurText, RotatingText, CountUp, SpotlightCard, AnimatedContent, ClickSpark, ShinyText, GradientText, Magnet, ScrollVelocity, and a crystal-lattice particle field in the hero
- Motion and GSAP for animation, Mermaid for the flowcharts

## Run locally

```bash
npm install
npm run dev
```

Every push to `main` builds and deploys to GitHub Pages through GitHub Actions.
