// views.js — one render function per section. Each returns the HTML for
// its page; app.js puts it in #view and wires the buttons.
import { CATEGORIES, HOUSEHOLD, MONTH, SEED_HISTORY } from './data.js';
import {
  getState, spentSoFar, spentByCategory, totalBudgeted, billsDueSoon,
} from './store.js';
import { money, money0, pct, shortDate, esc } from './format.js';
import { donut, trendBars } from './charts.js';

function catLabel(id) {
  return (CATEGORIES.find((c) => c.id === id) || { label: id }).label;
}

function catColor(id) {
  return (CATEGORIES.find((c) => c.id === id) || { color: '#999' }).color;
}

function head(title, blurb) {
  return `<div class="pagehead"><h1>${title}</h1><p>${blurb}</p></div>`;
}

function budgetMeter(spent, limit) {
  const p = pct(spent, limit);
  const cls = p > 100 ? 'over' : p >= 85 ? 'near' : '';
  const note = p > 100
    ? `<span class="budget-note over">${money(spent - limit)} over budget</span>`
    : `<span class="budget-note">${money(limit - spent)} left of ${money0(limit)}</span>`;
  return `<div class="meter"><i class="${cls}" style="width:${Math.min(100, p)}%"></i></div>${note}`;
}

/* ---------------- Dashboard ---------------- */

export function viewDashboard() {
  const s = getState();
  const spent = spentSoFar();
  const income = HOUSEHOLD.incomeMonthly;
  const left = income - spent;
  const byCat = spentByCategory();
  const slices = CATEGORIES.map((c) => ({ label: c.label, value: Math.round(byCat[c.id] || 0), color: c.color }))
    .filter((x) => x.value > 0)
    .sort((a, b) => b.value - a.value);
  const recent = [...s.transactions].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 8);
  const due = billsDueSoon();
  const dueTotal = due.reduce((a, b) => a + b.amount, 0);
  const goals = s.goals;

  const statCards = `
    <div class="grid stats">
      <div class="card stat"><div class="label">Income in</div><div class="big">${money0(income)}</div><div class="sub">2 paychecks this month</div></div>
      <div class="card stat"><div class="label">Spent so far</div><div class="big">${money0(spent)}</div><div class="sub">of ${money0(totalBudgeted())} budgeted</div></div>
      <div class="card stat"><div class="label">Left to spend</div><div class="big ${left < 0 ? 'warn' : 'good'}">${money0(left)}</div><div class="sub">${pct(left, income)}% of income still free</div></div>
      <div class="card stat"><div class="label">Bills still to pay</div><div class="big warn">${money0(dueTotal)}</div><div class="sub">${due.length} bills open in November</div></div>
    </div>`;

  const spending = `
    <div class="card">
      <h2>Where the money went</h2>
      <div class="chart-wrap">
        ${donut(slices)}
        <ul class="legend">
          ${slices.map((x) => `<li><span class="dot" style="background:${x.color}"></span>${x.label}<span class="amt">${money0(x.value)}</span></li>`).join('')}
        </ul>
      </div>
      <p class="tip">Housing is rent ($1,650). Groceries are the biggest day-to-day cost — see <a href="#/budgets">Budgets</a> to trim it.</p>
    </div>`;

  const budgetBars = `
    <div class="card">
      <h2>Budgets at a glance</h2>
      ${CATEGORIES.map((c) => {
        const spentC = Math.round((byCat[c.id] || 0) * 100) / 100;
        const limit = s.budgets[c.id];
        return `<div class="budget-row">
          <div class="budget-top"><span class="cat">${c.label}</span><span class="fig"><b>${money(spentC)}</b> / ${money0(limit)} · ${pct(spentC, limit)}%</span></div>
          ${budgetMeter(spentC, limit)}
        </div>`;
      }).join('')}
      <p class="tip"><a href="#/budgets">Open Budgets</a> to change any limit.</p>
    </div>`;

  const bills = `
    <div class="card">
      <h2>Bills still to pay</h2>
      ${due.length === 0
        ? '<p>All bills are paid for November. Nice work.</p>'
        : `<ul class="list">${due.map((b) => `<li><div><div class="who">${esc(b.name)}</div><div class="when">Due ${shortDate(b.due)} · ${esc(b.note)}</div></div><span class="money">${money(b.amount)}</span></li>`).join('')}</ul>`}
      <p class="tip"><a href="#/bills">Open Bills</a> to mark one paid.</p>
    </div>`;

  const goalsCard = `
    <div class="card">
      <h2>Savings goals</h2>
      ${goals.map((g) => `<div class="goal">
        <div class="goal-head"><span class="name">${esc(g.name)}</span><span class="fig"><b>${money0(g.saved)}</b> of ${money0(g.target)} · <span class="pct">${pct(g.saved, g.target)}%</span></span></div>
        <div class="meter"><i style="width:${pct(g.saved, g.target)}%"></i></div>
      </div>`).join('')}
      <p class="tip"><a href="#/goals">Open Goals</a> to add money.</p>
    </div>`;

  const txTable = `
    <div class="card">
      <h2>Recent spending</h2>
      <table>
        <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>
        <tbody>
          ${recent.map((t) => `<tr><td>${shortDate(t.date)}</td><td>${esc(t.merchant)}</td><td><span class="pill">${catLabel(t.category)}</span></td><td class="num money neg">−${money(t.amount)}</td></tr>`).join('')}
        </tbody>
      </table>
      <p class="tip"><a href="#/transactions">See all ${s.transactions.length} transactions</a> — add, filter or delete any of them.</p>
    </div>`;

  return `${head('Good evening, Rivera household', `${MONTH} · ${HOUSEHOLD.members.join(' · ')} · November is 26 days in and the household is $${Math.round(left).toLocaleString('en-US')} ahead of plan.`)}
    <div class="callout"><b>Heads up:</b> groceries are ${money(Math.round((byCat.groceries - s.budgets.groceries) * 100) / 100)} over budget with 4 days left — cook from the pantry this week and it evens out.</div>
    ${statCards}
    <div class="grid two-col" style="margin-bottom:18px">${spending}${budgetBars}</div>
    <div class="grid two-col" style="margin-bottom:18px">${bills}${goalsCard}</div>
    ${txTable}`;
}

/* ---------------- Transactions ---------------- */

export function viewTransactions(filter = { q: '', cat: 'all' }) {
  const s = getState();
  const q = filter.q.trim().toLowerCase();
  const rows = [...s.transactions]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .filter((t) => (filter.cat === 'all' || t.category === filter.cat)
      && (!q || t.merchant.toLowerCase().includes(q)));
  const total = rows.reduce((a, t) => a + t.amount, 0);

  return `${head('Transactions', `${s.transactions.length} purchases and payments in ${MONTH}. Add a new one below — totals update right away.`)}
    <div class="card" style="margin-bottom:18px">
      <h2>Add a transaction</h2>
      <form class="inline-form" id="add-tx">
        <label class="field">What was it?<input name="merchant" required maxlength="60" placeholder="e.g. Green Mart groceries"></label>
        <label class="field">Category
          <select name="category">${CATEGORIES.map((c) => `<option value="${c.id}" ${c.id === 'groceries' ? 'selected' : ''}>${c.label}</option>`).join('')}</select>
        </label>
        <label class="field">Amount ($)<input name="amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></label>
        <label class="field">Date<input name="date" type="date" value="2026-11-26" required></label>
        <button class="btn" type="submit">Add transaction</button>
      </form>
    </div>
    <div class="card">
      <h2>All transactions · ${money(total)} shown</h2>
      <div class="toolbar">
        <input type="search" id="tx-search" placeholder="Search a shop or item…" value="${esc(filter.q)}" aria-label="Search transactions">
        <select id="tx-cat" aria-label="Filter by category">
          <option value="all">All categories</option>
          ${CATEGORIES.map((c) => `<option value="${c.id}" ${filter.cat === c.id ? 'selected' : ''}>${c.label}</option>`).join('')}
        </select>
      </div>
      ${rows.length === 0
        ? '<p>Nothing matches that search. Try another word or category.</p>'
        : `<table>
          <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
          <tbody>
            ${rows.map((t) => `<tr><td>${shortDate(t.date)}</td><td>${esc(t.merchant)}</td><td><span class="pill">${catLabel(t.category)}</span></td><td class="num money neg">−${money(t.amount)}</td><td class="num"><button class="row-del" data-del="${t.id}" title="Delete this transaction" aria-label="Delete ${esc(t.merchant)}">×</button></td></tr>`).join('')}
          </tbody>
        </table>`}
    </div>`;
}

/* ---------------- Budgets ---------------- */

export function viewBudgets() {
  const s = getState();
  const byCat = spentByCategory();
  const totalLimit = totalBudgeted();
  const totalSpent = spentSoFar();

  return `${head('Budgets', `November's plan: ${money0(totalLimit)} across ${CATEGORIES.length} categories, against ${money0(HOUSEHOLD.incomeMonthly)} of income. Change any limit — the bars move at once.`)}
    <div class="callout"><b>The rule we live by:</b> every dollar gets a job before the month starts. ${money0(HOUSEHOLD.incomeMonthly - totalLimit)} of income is not budgeted — it goes straight to savings goals.</div>
    <div class="card" style="margin-bottom:18px">
      <h2>Budget vs actual — ${money0(totalSpent)} spent of ${money0(totalLimit)} planned</h2>
      ${CATEGORIES.map((c) => {
        const spentC = Math.round((byCat[c.id] || 0) * 100) / 100;
        const limit = s.budgets[c.id];
        return `<div class="budget-row">
          <div class="budget-top"><span class="cat"><span class="dot" style="display:inline-block;width:12px;height:12px;border-radius:4px;background:${c.color};margin-right:8px"></span>${c.label}</span><span class="fig"><b>${money(spentC)}</b> / ${money0(limit)} · ${pct(spentC, limit)}%</span></div>
          ${budgetMeter(spentC, limit)}
          <div class="budget-edit">
            <label class="field">Monthly limit ($)<input type="number" min="0" step="5" value="${limit}" data-budget="${c.id}"></label>
            <button class="btn ghost small" type="button" data-save-budget="${c.id}">Update limit</button>
          </div>
        </div>`;
      }).join('')}
    </div>
    <div class="card">
      <h2>How the plan is built</h2>
      <p>Rent is fixed at $1,650. Groceries get the biggest flexible slice because four people eat three meals a day. Dining out is capped at $320 — one takeaway night a week, no more. Transport covers fuel and bus passes. The fun budget is small on purpose: the kids' best nights this month (board games, a movie at home) cost under $40 together.</p>
      <p class="tip">Overspending in one category is not a failure — it is a signal. Move money from a category with room left, or let the next month's limit learn from it.</p>
    </div>`;
}

/* ---------------- Bills ---------------- */

export function viewBills() {
  const s = getState();
  const unpaid = s.bills.filter((b) => !b.paid);
  const paid = s.bills.filter((b) => b.paid);
  const unpaidTotal = unpaid.reduce((a, b) => a + b.amount, 0);
  const today = '2026-11-26';

  const billRow = (b) => {
    const late = !b.paid && b.due < today;
    const pill = b.paid ? '<span class="pill paid">Paid ✓</span>'
      : late ? '<span class="pill late">Overdue</span>'
      : '<span class="pill due">Due soon</span>';
    return `<li>
      <div><div class="who">${esc(b.name)} ${pill}</div><div class="when">Due ${shortDate(b.due)} · ${esc(b.note)}</div></div>
      <div style="display:flex;gap:10px;align-items:center">
        <span class="money">${money(b.amount)}</span>
        <button class="btn ${b.paid ? 'ghost' : ''} small" type="button" data-bill="${b.id}">${b.paid ? 'Mark unpaid' : 'Mark paid'}</button>
      </div>
    </li>`;
  };

  return `${head('Bills', `Eight bills in ${MONTH}. ${paid.length} paid, ${unpaid.length} still open — ${money(unpaidTotal)} left to pay before the month ends.`)}
    <div class="grid stats" style="margin-bottom:18px">
      <div class="card stat"><div class="label">Still to pay</div><div class="big warn">${money0(unpaidTotal)}</div><div class="sub">${unpaid.length} bills open</div></div>
      <div class="card stat"><div class="label">Already paid</div><div class="big good">${money0(paid.reduce((a, b) => a + b.amount, 0))}</div><div class="sub">${paid.length} bills settled</div></div>
      <div class="card stat"><div class="label">Next due</div><div class="big">${unpaid.length ? shortDate(unpaid[0].due) : '—'}</div><div class="sub">${unpaid.length ? esc(unpaid[0].name) + ' · ' + money(unpaid[0].amount) : 'Nothing due'}</div></div>
      <div class="card stat"><div class="label">Month total</div><div class="big">${money0(s.bills.reduce((a, b) => a + b.amount, 0))}</div><div class="sub">all 8 bills together</div></div>
    </div>
    <div class="grid two-col">
      <div class="card"><h2>Still to pay</h2>
        ${unpaid.length === 0 ? '<p>Every bill is paid. Enjoy the last days of the month.</p>' : `<ul class="list">${unpaid.map(billRow).join('')}</ul>`}
      </div>
      <div class="card"><h2>Paid</h2>
        ${paid.length === 0 ? '<p>Nothing paid yet.</p>' : `<ul class="list">${paid.map(billRow).join('')}</ul>`}
      </div>
    </div>
    <p class="tip">Tip: pay the car insurance before Nov 25 to avoid the late fee. Marking a bill paid here moves it to the Paid list and updates the totals above.</p>`;
}

/* ---------------- Goals ---------------- */

export function viewGoals() {
  const s = getState();
  const totalSaved = s.goals.reduce((a, g) => a + g.saved, 0);
  const totalTarget = s.goals.reduce((a, g) => a + g.target, 0);

  return `${head('Savings goals', `${money0(totalSaved)} saved toward ${money0(totalTarget)} of goals. Every spare dollar from the budget lands here — add some now and watch the bars move.`)}
    <div class="grid stats" style="margin-bottom:18px">
      <div class="card stat"><div class="label">Saved so far</div><div class="big good">${money0(totalSaved)}</div><div class="sub">across ${s.goals.length} goals</div></div>
      <div class="card stat"><div class="label">Still to save</div><div class="big">${money0(totalTarget - totalSaved)}</div><div class="sub">to finish every goal</div></div>
      <div class="card stat"><div class="label">Closest goal</div><div class="big">${pct(s.goals[0].saved, s.goals[0].target)}%</div><div class="sub">${esc(s.goals[0].name)}</div></div>
      <div class="card stat"><div class="label">This month's spare</div><div class="big">${money0(HOUSEHOLD.incomeMonthly - spentSoFar())}</div><div class="sub">available to move to goals</div></div>
    </div>
    <div class="card">
      <h2>Your goals</h2>
      ${s.goals.map((g) => `<div class="goal">
        <div class="goal-head"><span class="name">${esc(g.name)}</span><span class="fig"><b>${money0(g.saved)}</b> of ${money0(g.target)} · <span class="pct">${pct(g.saved, g.target)}%</span></span></div>
        <div class="meter"><i style="width:${pct(g.saved, g.target)}%"></i></div>
        <p style="margin:6px 0 10px;font-size:14px;color:var(--muted)">${esc(g.note)} — ${money0(g.target - g.saved)} to go.</p>
        <div class="goal-actions">
          <label class="field">Add ($)<input type="number" min="1" step="1" value="50" data-goal-amt="${g.id}"></label>
          <button class="btn amber small" type="button" data-goal-add="${g.id}">Add to goal</button>
          ${g.saved >= g.target ? '<span class="pill paid">Goal reached ✓</span>' : ''}
        </div>
      </div>`).join('')}
    </div>
    <p class="tip">The emergency fund comes first: once it hits $6,000, the monthly spare splits between the road trip and the kids' bikes.</p>`;
}

/* ---------------- Reports ---------------- */

export function viewReports() {
  const s = getState();
  const byCat = spentByCategory();
  const spent = spentSoFar();
  const history = SEED_HISTORY.map((h) => (h.month === 'Nov' ? { ...h, spent: Math.round(spent) } : h));
  const avg = Math.round(history.slice(0, 5).reduce((a, h) => a + h.spent, 0) / 5);
  const top = [...CATEGORIES]
    .map((c) => ({ label: c.label, spent: Math.round(byCat[c.id] || 0), limit: s.budgets[c.id] }))
    .sort((a, b) => b.spent - a.spent);

  return `${head('Reports', `Six months of household spending, and how November stacks up. November is ${spent > avg ? 'running hotter' : 'running cooler'} than the five-month average of ${money0(avg)}.`)}
    <div class="grid stats" style="margin-bottom:18px">
      <div class="card stat"><div class="label">November spending</div><div class="big">${money0(spent)}</div><div class="sub">rent included</div></div>
      <div class="card stat"><div class="label">5-month average</div><div class="big">${money0(avg)}</div><div class="sub">Jun – Oct</div></div>
      <div class="card stat"><div class="label">Biggest category</div><div class="big">${top[0].label}</div><div class="sub">${money0(top[0].spent)} this month</div></div>
      <div class="card stat"><div class="label">Savings rate</div><div class="big good">${pct(HOUSEHOLD.incomeMonthly - spent, HOUSEHOLD.incomeMonthly)}%</div><div class="sub">of income kept</div></div>
    </div>
    <div class="grid two-col" style="margin-bottom:18px">
      <div class="card">
        <h2>Spending, Jun – Nov</h2>
        ${trendBars(history)}
        <p class="tip">September was the dearest month — back-to-school shopping. November's bar is amber: the month is not over yet.</p>
      </div>
      <div class="card">
        <h2>November by category</h2>
        ${top.map((c) => `<div class="budget-row">
          <div class="budget-top"><span class="cat">${c.label}</span><span class="fig"><b>${money(c.spent)}</b> / ${money0(c.limit)}</span></div>
          ${budgetMeter(c.spent, c.limit)}
        </div>`).join('')}
      </div>
    </div>
    <div class="card">
      <h2>What November teaches us</h2>
      <p><b>Groceries ran over.</b> Nine shops came to $778 against a $700 plan — Thanksgiving week pushed it over. Next month the plan moves to $750 and one big shop replaces two small ones.</p>
      <p><b>Utilities ran over too.</b> $367 against $310: the first cold snap meant more heating. Winter months get a $360 utilities budget from December.</p>
      <p><b>Dining stayed under.</b> $123 of a $320 plan — cooking at home four nights a week works, and the saved money went straight to the emergency fund.</p>
      <p class="tip">Reports update themselves: add a transaction, change a budget or pay a bill anywhere in the site and these numbers follow.</p>
    </div>`;
}
