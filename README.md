# 3K Trivia — Retro-Modern Browser Edition

Inspired by IBM's 1984 DOS classic *3-K Trivia* (Zee Programming / IBM Personally Developed Software), rebuilt as a retro-modern local multiplayer browser game.

## Features

- **Local Multiplayer (2–6 players or teams, plus Solo practice)** with editable names and configurable rounds.
- **3-Reel Category Slot Machine** across 9 categories (*Science, History, Geography, Nature, Sports, Show Business, True Trivia, General, and Las Vegas Trivia*) plus **Jokers** that narrow your choices and multiply points (`2×` or `3×`).
- **Letter Blank Board & Paid Hints:** displays exact word breaks and blank character tiles; buy letter hints in exchange for deducting points.
- **Countdown Timer:** adjustable per-question countdown clock (`20s` / `30s` / `45s` / `60s` / `Off`) with visual warning bar.
- **Forgiving Answer Checker:** ignores capitalization, punctuation, leading articles ("the/a/an"), and minor spelling typos while keeping numbers exact.
- **Built-in Question Manager:** add, edit, search, delete, export, or import custom questions right in the browser (saved automatically).
- **Hall of Fame Leaderboard:** tracks top scores in your browser across matches.
- **Optional Retro Sound Effects:** synthesized slot spins, Joker fanfares, hint blips, and timer ticks (toggleable anytime).

## Project Files (Plain-English Map)

- `index.html` — The **screen layouts** (Setup, Slot Machine & Question board, Game Over, Question Manager, Hall of Fame).
- `style.css` — The **retro-modern visual design** (arcade cabinet styling, slot reels, glowing letter tiles, countdown bar).
- `questions.js` — The **95 built-in starter questions** across all 9 categories (including Las Vegas Trivia).
- `storage.js` — The **local browser storage layer** (saves your custom questions and Hall of Fame scores).
- `sound.js` — Synthesized retro sound effects (no external audio files needed).
- `app.js` — The **game engine** (slot machine logic, letter blanks, hints, timer, forgiving answer checker, and screen navigation).

## How to Play Locally

Double-click `index.html` in Windows File Explorer, or run in PowerShell:

```powershell
start index.html
```

## Saving & Uploading Updates to GitHub

```powershell
git status
git add .
git commit -m "Describe your update"
git push
```
