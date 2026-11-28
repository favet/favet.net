---
title: Muzak
# url: https://muzak.net  (runs on the home PC; add the url back once it loads again)
summary: Every upcoming Portland show in one list, ranked by how much I'd like it.
order: 5
year: 2026
tools: [Python, PostgreSQL, Last.fm]
---

Portland has dozens of venues and no single place to see what's on. Muzak collects about 35 venue calendars every night, merges the duplicates, and scores every show against what I actually listen to.

## What it does

- Scrapes venue calendars and Ticketmaster nightly, and splits messy bills into separate acts
- Scores each show on two things: how much I already play the act, and how close it is to what I play
- Explains every score in one line, like "you play them 577×"
- Anyone can type in their own Last.fm or ListenBrainz name and get the list ranked for them
- Builds a Spotify playlist of bands coming to town
