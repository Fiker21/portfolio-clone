<div align="center">

# Portfolio Clone

**A scroll-driven portfolio, built scene by scene.**
Vite · GSAP · Lenis · plain JavaScript, no framework.



</div>



## Contents

1. [What's inside](#whats-inside)
2. [Quick start](#quick-start)
3. [Project structure](#project-structure)
4. [A note on content](#a-note-on-content)



## What's inside

The page is one long scroll made of five scenes. Each scene has its own module and stylesheet.

| # | Scene | What happens |
|---|-------|--------------|
| 01 | **Introduce** | Big name opening that shrinks into the sidebar, then the statement and animated stats (counting up). |
| 02 | **Skills** | Four skill rows that slide in from alternating sides. |
| 03 | **Works** | A pinned strip of 5 tilted cards that scrolls sideways, then the experience scene and a pinned 5-slide slider. |
| 04 | **Awards** | Recognitions list, then a pinned wheel of 10 cards: five show at a time and scrolling spins it half a turn to the other five. |
| 05 | **Contact** | Full-screen wall of 15 tiles with the headline and email in front. Drag the wall, it springs back. |




## Quick start

You need **Node 20.19+** (or 22.12+). Check with `node -v`.

bash
npm install
npm run dev

Open the address Vite prints, usually <http://localhost:5173>.

| Command | What it does |
|---------|--------------|
| `npm run dev` | Dev server with live reload |
| `npm run build` | Production site in `dist/` |
| `npm run preview` | Serves `dist/` the way it will run live |


## Project structure

| Path | What it does |
|------|--------------|
| `index.html` | Markup for every scene |
| `vite.config.js` | Build settings |
| `src/main.js` | Starts everything, in scroll order |
| `src/config.js` | ★ The one file you edit |
| `src/sections/` | One module per scene: `hero.js`, `skills.js`, `portfolio.js` (works strip), `wpkoi.js` (experience and slider), `awards.js` (10-card wheel), `contact.js` (tile wall) |
| `src/ui/` | `content.js` (applies the config), `smoothScroll.js`, `ruler.js` (rulers, HUD, spotlight), `sidebarNav.js`, `grain.js` |
| `src/canvas/` | `cityScene.js`: the drawn night street, replaced by `cityVideo` if you set one |
| `src/utils/` | `dom.js` (helpers and picture/video filling), `state.js` (shared state) |
| `src/styles/` | One stylesheet per area |
| `public/img/` `public/media/` `public/font/` | Your pictures, videos and fonts |


## A note on content

This project is a learning exercise in recreating scroll-driven page techniques with original code. 
