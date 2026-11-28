---
title: Spire Co-pilot
summary: Watches my Slay the Spire 2 runs and suggests the next play. Behind it, the real game runs in 20 copies at once.
order: 3
year: 2026
tools: [Python, .NET]
featured: true
status: in progress
color: red
stat:
  value: "1,514"
  label: Slay the Spire 2 decisions a second
  squares: 20
facts:
  - { value: "20", label: copies of the game }
  - { value: "0", label: crashes }
---

A co-pilot for Slay the Spire 2, and a practice ground for teaching a computer to play it well.

## What it does

- Reads the game from my screen and suggests the next play
- Runs the game's own code with no graphics, 20 copies at once
- Makes about 1,500 decisions a second, with no crashes in a 100-second stress test
- Feeds those games to a search that looks ahead, and to models that learn from them
