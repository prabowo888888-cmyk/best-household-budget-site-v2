[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/prabowo888888-cmyk/best-household-budget-site-v2/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/prabowo888888-cmyk/best-household-budget-site-v2/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# Porchlight Budget

Porchlight Budget is a small, fully working household budget site for the
Rivera household — Maya and Daniel, two kids, and a dog named Biscuit — for
November 2026. It runs entirely from its own files: open it in a browser and
everything works with no internet connection at all. There is no account, no
server, and nothing leaves the machine. The household's figures live in the
browser's local storage, so edits survive a reload and the Reset button at
the bottom of any page brings the November demo figures back.

## What it does

The site has six sections, reached from the navigation bar at the top of
every page:

- **Dashboard** — the month at a glance. Income in, money spent, what is
  left to spend, and the bills still to pay. Below that, a donut chart of
  where the money went, budget bars for every category, the next bills,
  savings-goal progress, and the most recent spending.
- **Transactions** — all 26 purchases and payments of the month. Add a new
  one with the form at the top, search by shop or item, filter by category,
  or delete any row. Totals and the dashboard follow every change at once.
- **Budgets** — one limit per category, next to what has actually been
  spent. Groceries and utilities are over their November limits, and the
  page says so plainly. Any limit can be raised or lowered in place, and
  the bars and percentages move immediately.
- **Bills** — eight bills for the month, split into still to pay and paid.
  Marking one paid moves it across and updates the totals. Car insurance
  is due on the 25th; the gym and the streaming bundle follow before the
  month ends.
- **Goals** — four savings goals, from the emergency fund to holiday gifts,
  each with a progress bar and a way to add money to it right there.
- **Reports** — a six-month spending trend, November broken down by
  category, the savings rate, and three short notes on what November
  taught the household: groceries and utilities ran over, dining stayed
  well under.

## How it is built

The site is plain static files under `app/`, with no build step and no
external requests:

- `app/index.html` — the page shell: header, navigation, and the mount
  point every section renders into.
- `app/style.css` — the whole look: deep teal and warm amber on cream,
  with a single-column layout under 860 pixels wide for phones.
- `app/data.js` — the November demo figures: categories, budgets,
  transactions, bills, goals, and six months of history.
- `app/store.js` — the saved state: loading and saving local storage,
  and the totals (spent so far, spending by category) every view reads.
- `app/format.js` — money and date formatting helpers.
- `app/charts.js` — the charts, drawn as inline SVG with no library:
  the spending donut and the monthly trend bars.
- `app/views.js` — one render function per section.
- `app/app.js` — the entry point: hash routing and wiring every button
  and form to the store.

`main.ts` at the repository root hands the site in: it copies `app/` and
`screenshots/` to the output directory and writes `dossier.json` with the
vendored make.fun library in `vendor/`. Run it with
`MAKEFUN_OUTPUT_DIR=out node main.ts`.

## How to run it

Serve `app/` with any static file server — for example,
`python3 -m http.server --directory app 8080` — then open
http://localhost:8080. Or open `app/index.html` directly from the file
system. Either way the site works offline, on a desktop and on a phone.
