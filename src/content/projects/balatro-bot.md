---
title: Balatro Bot
summary: Teaching a computer to play Balatro. It gets a little further every game. It hasn't won yet.
order: 4
year: 2026
tools: [Python, PyTorch]
featured: true
status: in progress
color: blue
chart: balatro-ante
facts:
  - { value: "153,335", label: games played }
  - { value: "6 of 8", label: best ante }
  - { value: "0", label: "wins, so far" }
---

Balatro is a deck-building game built on poker hands. This bot learns it the slow way: by playing it over and over and keeping what works.

## What it does

- Plays 256 games at once, about 6,000 moves a second
- Learns from its own results with reinforcement learning
- In an early five-minute training run it played 153,335 games, and its average ante climbed from 1.0 to 1.3
- Its best game reached ante 6 of 8. It has not won one yet.
