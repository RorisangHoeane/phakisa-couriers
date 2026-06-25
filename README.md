# Phakisa Couriers — Website

> **Hi Rorisang!** 👋 This is your project for the week. Read this whole README before you start.
> Everything you need is here. Take it one task at a time and ask if you get stuck.

**Business:** Phakisa Couriers
**Tagline:** *Phakisa means hurry*
**Where:** Kempton Park, with depots in JHB, CPT, DBN & PE

---

## What this business is

Phakisa Couriers is a national parcel-delivery company. Customers send parcels between major cities and want two things from the website: to **track** a parcel they've sent, and to get a quick **price quote** before booking a delivery.

## What you're building

A **parcel tracking + quote** tool. Visitors type a tracking number to see the delivery status and history, and use a calculator to estimate the cost of sending a parcel. All data is local JSON — no database.

The project is **already set up and running** — open it, run `npm install` then `npm run dev`,
and you'll see a working starter page. Your job is to finish the parts marked with `TODO`
comments in the code.

> This is a **front-end only** project. **No database and no backend** — all the data lives in
> `src/data/` as JSON files, and forms just show a confirmation message on screen.

## Your tasks (do them in order)

- [ ] **Task 1 — Read the code.** Run the project. Try the tracking numbers PHK1042AB, PHK2298CD and PHK3781EF. Read `src/App.jsx`, `src/components/TrackResult.jsx`, and the data in `src/data/parcels.json`.
- [ ] **Task 2 — Polish the timeline.** In `TrackResult.jsx`, make the **most recent** history step stand out (bold, a different colour dot, or a 'Latest' label). Add a small icon or colour per status.
- [ ] **Task 3 — Quote calculator.** Build the calculator in the section marked `id="quote"`. Use `src/data/pricing.json`. Let the user pick a service and type a weight in kg, then show: price = base + perKg × weight, formatted in Rands.
- [ ] **Task 4 — Validation & quote summary.** Stop the calculator showing a price until a service is chosen and the weight is a positive number. Show the chosen service name and delivery time next to the price.

### Stretch goals (only if you finish early)

- [ ] Add a 'From → To' city dropdown and show a fun estimated delivery date.
- [ ] Remember the last tracking number searched and show it as a quick button.
- [ ] Add a simple 'Book this delivery' button that shows a confirmation with the quoted price.

## Tech you'll use

- **React** (with JSX) — components, `useState`, props
- **Vite** — the build tool / dev server
- **Tailwind CSS v4** — all styling is done with utility classes

## Getting started

You'll need **Node.js 18 or newer** installed. Check with `node -v`.

```bash
npm install      # install dependencies (only needed once)
npm run dev      # start the dev server, then open the link it prints (usually http://localhost:5173)
npm run build    # build the production version into /dist
npm run preview  # preview the production build
```

That's it — Tailwind is already wired up. Just save a file and the page reloads.

## How Tailwind is set up (already done for you)

You do **not** need to configure anything. Tailwind v4 is installed through the official Vite plugin:

- `vite.config.js` loads the `@tailwindcss/vite` plugin.
- `src/index.css` has one line at the top: `@import "tailwindcss";`
- There is **no** `tailwind.config.js` or `postcss.config.js` to worry about.

Just write Tailwind classes in your JSX, e.g. `<div className="rounded-xl bg-brand p-4 text-white">`.

We also added 3 brand colours you can use anywhere: `brand`, `brand-dark`, and `accent`
(e.g. `bg-brand`, `text-accent`, `border-brand-dark`). They're defined in `src/index.css`.

## Project structure

```
phakisa-couriers/
├─ public/
│  └─ logo.svg        ← placeholder logo. REPLACE THIS with the real logo.
├─ src/
│  ├─ data/           ← sample data as .json (import it like a normal file)
│  ├─ components/     ← reusable UI pieces
│  ├─ App.jsx         ← the main page. Look for the "TODO" comments — that's your work.
│  ├─ main.jsx        ← app entry point (you won't need to touch this)
│  └─ index.css       ← Tailwind import + brand colours
├─ index.html
├─ vite.config.js
└─ package.json
```

## Adding the logo

A placeholder logo lives at `public/logo.svg`. When you get the real logo, drop it into the
`public/` folder. If it's a PNG, name it `logo.png` and update the `<img src="/logo.svg" ... />`
lines (and the `<link rel="icon">` in `index.html`) to point at the new file.

## Tips

- Work through the tasks **in order** — each one builds on the last.
- Look for `// TODO (task N)` comments in `src/App.jsx`. They tell you exactly where to work.
- Keep components small. If a chunk of JSX gets big, move it into `src/components/`.
- Commit your work often (see below). Small commits with clear messages are good habits.
- Stuck? Re-read the task, then check the React docs (react.dev) and Tailwind docs (tailwindcss.com).

## Saving your work to GitHub

**Step 1 — turn this folder into a git repo (do this once):**

```bash
git init
git add .
git commit -m "Initial project skeleton"
```

**Step 2 — create a new EMPTY repository** on github.com (don't tick "Add a README").

**Step 3 — connect it and push** (replace the URL with the one GitHub gives you):

```bash
git remote add origin https://github.com/YOUR-USERNAME/phakisa-couriers.git
git branch -M main
git push -u origin main
```

After that, every time you finish a piece of work:

```bash
git add .
git commit -m "Describe what you did"
git push
```


---

*This is a practice project built for training. The business details are realistic but fictional.*
