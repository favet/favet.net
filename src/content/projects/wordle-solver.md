---
title: Wordle Solver
summary: Tells you the best next guess. All 2,315 answers in five tries or fewer, 3.42 on average.
order: 2
year: 2026
tools: [Python, NumPy, FastAPI]
featured: true
color: green
shots:
  - src: ./images/wordle-solver.png
    alt: "The solver after finding MOUTH in four guesses: SALET, NORTH, ABOHM, then MOUTH, all green."
---

Type in your guesses and the colors Wordle gave you, and it tells you the best next word. It plans ahead for every answer that's still possible, instead of chasing the most likely one.

## What it does

- Opens with SALET, then follows a precomputed map of the best reply to every result
- Works out the best move from any position, including games you started yourself
- Solves every one of the 2,315 original answers in five guesses or fewer
- Averages 3.42 guesses, the best possible for that answer list
