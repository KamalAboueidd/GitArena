<div align="center">
  <img src="./public/favicon.svg" alt="GitCamp Icon" width="72" height="72" />
  <br />
  <br />
  <p><strong>GitCamp — Learn Git &amp; GitHub. The Easy Way.</strong></p>
  <p>
    A fast, beginner-friendly <strong>Git &amp; GitHub</strong> learning platform and quick command reference
    written in natural <strong>Egyptian Arabic (Masri)</strong> with English technical terms.
  </p>

  <p>
    <a href="https://gittcamp.vercel.app" target="_blank">
      <img src="https://img.shields.io/badge/Live%20Platform-gittcamp.vercel.app-FF5A36?style=flat&logo=vercel&logoColor=white" alt="Live Platform" />
    </a>
    <img src="https://img.shields.io/badge/Lessons-18%20Egyptian%20Arabic-141414?style=flat" alt="18 Lessons" />
    <img src="https://img.shields.io/badge/Cheat%20Sheet-73%2B%20Commands-EA580C?style=flat&logo=git&logoColor=white" alt="73+ Commands" />
    <img src="https://img.shields.io/badge/Built%20With-Astro%20%2B%20React-16A34A?style=flat&logo=astro&logoColor=white" alt="Astro + React" />
    <img src="https://img.shields.io/badge/Access-Zero%20Sign--Up-EAB308?style=flat" alt="Zero Sign-Up" />
  </p>
</div>

## Quick Preview

<div align="center">
  <img src="./src/assets/README/HeroCamp.gif" alt="GitCamp Walkthrough" width="100%" />
</div>

## What GitCamp Does

**GitCamp** is built for developers who want to understand **Git** and **GitHub** without getting lost in long, academic courses. Every concept is broken down into two clear parts in **Egyptian Arabic**:

- **El-Fekra Be-Basata** — A simple, real-world mental model of what the concept does and why developers use it.
- **Ba'a Netabba'** — Step-by-step practical commands, realistic frontend/React/Astro examples, and common mistakes to avoid.

## Platform Walkthrough

### 1. Focused Single-Screen Hero

Clean Neo-Brutalist entry screen that gets you straight into learning or jumping to the command cheat sheet in one click.

<img src="./src/assets/README/Macbook-Air-gittcamp.vercel.app.webp" alt="GitCamp Hero Screen" width="100%" />

### 2. Three-Column Interactive Lessons

- **Left Learning Path** — Collapsible categories covering **18 complete lessons** from installation and commits to branching, merge conflicts, forking, pull requests, stashing, tags, SSH authentication, and common Git errors.
- **Center Lesson Area** — Custom SVG visual diagrams, copyable terminal blocks, Masri explanations, and a **4-column command reference grid**.
- **Right Utility Panel** — Live **Study Progress** ring saved in `localStorage`, **Quick Commands** box, **Pro Tips**, and related lessons.

<img src="./src/assets/README/Macbook-Air-gittcamp.vercel.app%20(1).webp" alt="GitCamp Lesson Page" width="100%" />

### 3. Quick Command Reference

All **73+ essential Git commands** in one searchable page. Filter by category, search by keyword or command name, copy any command in one tap, and grab ready-to-use **command combinations** for uploading new projects or opening Pull Requests.

<img src="./src/assets/README/Macbook-Air-gittcamp.vercel.app%20(2).webp" alt="GitCamp Quick Command Reference" width="100%" />

## Learn on the Go — Mobile Experience

Whether you are **on your way to college**, **commuting**, or **heading to work**, **GitCamp** is designed to be effortless on your phone:

- **Zero-lag reading** — Lightweight static pages with crisp **Cairo** Arabic typography and proper **RTL/LTR** code isolation.
- **Full-height Mobile Drawer** — Open the sidebar to track your progress (`X/18`) and mark lessons as studied with one tap, with background scroll locked while browsing topics.
- **Concept Illustrations on Top** — Every lesson displays its custom visual diagram right at the top of the screen so you grasp the idea at a glance.
- **One-Tap Copy** — Copy any command or multi-line workflow straight from your phone without fighting horizontal overflow.

<div align="center">
  <img src="./src/assets/README/iPhone-15-PRO-MAX-gittcamp.vercel.app.webp" alt="GitCamp Mobile View" width="46%" />
</div>

## Key Features

- **18 Structured Lessons** across 5 categories: **Getting Started**, **Git Commands**, **GitHub Features**, **Advanced Basics**, and **Practical Workflows**.
- **Instant Global Search** (`Ctrl + K` or `/`) across all lessons and Git commands.
- **Quick Command Cheat Sheet** with category filters and real-world command combinations.
- **Persistent Progress Tracking** saved locally in the browser (`localStorage`).
- **One-Click Arabic Copy Buttons** on every command card and code block.
- **Official Git Reference Link** built into the footer for deeper lookup.

## Tech Stack

- **Astro** — Static-first architecture for instant page loads.
- **React** — Interactive islands for Search, Copy buttons, Progress tracking, and Quick Reference filtering.
- **JavaScript** — Modular curriculum data and progress utilities.
- **Custom Neo-Brutalist CSS** — Global CSS variables, Swiss grid background, hard offset shadows, and responsive breakpoints.

## Run Locally

```bash
# Clone the repository
git clone https://github.com/KamalAboueidd/GitCamp.git
cd GitCamp

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Official Reference

Looking for the full official documentation? Visit the [Official Git Documentation](https://git-scm.com/docs).
