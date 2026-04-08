# Terminal Portfolio — Cyberpunk Edition

A fully interactive terminal-based portfolio built with **Next.js 15**, **React 19**, **TypeScript**, and **Tailwind CSS**.

## Features

- Cyberpunk CRT aesthetic with scanlines, neon glow, and flicker animation
- Fully keyboard-driven terminal interface
- Tab autocomplete for commands
- ↑ / ↓ command history navigation
- Responsive — works on desktop and tablet

## Commands

| Command | Description |
|---|---|
| `help` | Show all commands |
| `whoami` | About me |
| `skills` | Tech stack |
| `projects` | Featured projects |
| `experience` | Work history |
| `education` | Academic background |
| `contact` | Get in touch |
| `open <name>` | Open a project URL |
| `clear` | Clear terminal |
| `banner` | Show ASCII banner |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Customization

Edit the data constants at the top of `app/page.tsx`:

- `OWNER` — your personal info
- `SKILLS` — your tech stack
- `PROJECTS` — your projects
- `EXPERIENCE` — work history
- `EDUCATION` — academic background

## Deploy

```bash
# Vercel (recommended)
npx vercel

# or build for any host
npm run build
npm start
```

## Tech Stack

- [Next.js 15](https://nextjs.org) — App Router, Server Components
- [React 19](https://react.dev) — with the new `use client` directive
- [TypeScript 5](https://www.typescriptlang.org)
- [Tailwind CSS 3](https://tailwindcss.com)
- JetBrains Mono — via Google Fonts
