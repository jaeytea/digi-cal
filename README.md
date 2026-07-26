# Digital Logic Calculator

A small web app for two things every CS geek (me) needs at some point(while solving DSA uhm uhm) : evaluating logic gates and converting between number systems.

It's intentionally simple — no backend, no accounts, just a calculator.

![Alt Text](public/image.png)

## What it does

- **Gate Logic Calculator** — pick 2–4 inputs, choose a gate (AND, OR, XOR, NAND, NOR, XNOR, NOT), and see the result computed live using real bitwise operations, with a selectable bit-width (4/8/16-bit) so results wrap around cleanly instead of showing confusing negative numbers.
- **Number System Conversion** — convert any value between binary, octal, decimal, and hexadecimal.

## Stack

- React + TypeScript (Vite)
- MUI (Material UI) for components
- React Router for page navigation
- Deployed on GitHub Pages

## Running it locally

```bash
npm install
npm run dev
```

## Building / deploying

```bash
npm run build
```

Deployed via GitHub Pages — see `vite.config.ts` for the `base` path if you're forking this and hosting your own.

## Why it's built the way it is

The logic and the UI are kept deliberately separate — `services` dir holds pure, framework-free functions that do the actual math, and the React components just call them, keeping it convenient to test the logic in isolation and reason about bugs without React in the mix.

---

Feel free to poke around, fork it, or tell me what's broken.
