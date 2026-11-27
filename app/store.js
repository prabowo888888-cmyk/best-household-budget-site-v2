// store.js — the household's saved state: load it, save it, reset it,
// and the totals every view reads. One module, one job.
import { seedState } from './data.js';

const KEY = 'porchlight-budget-v1';
const RENT = 1650;

let state = load();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return seedState();
    return parsed;
  } catch {
    return seedState();
  }
}

export function getState() {
  return state;
}

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private mode or full storage: the page still works for this visit.
  }
}

export function resetDemo() {
  state = seedState();
  save();
}

export function addTransaction(tx) {
  state.transactions.push({ id: 't' + Date.now().toString(36), ...tx });
  save();
}

export function deleteTransaction(id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  save();
}

export function setBudget(categoryId, limit) {
  state.budgets[categoryId] = Math.max(0, Math.round(limit));
  save();
}

export function toggleBillPaid(id) {
  const bill = state.bills.find((b) => b.id === id);
  if (bill) bill.paid = !bill.paid;
  save();
}

export function addToGoal(id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (!goal) return;
  goal.saved = Math.min(goal.target, Math.round((goal.saved + amount) * 100) / 100);
  save();
}

/** Money out this month: card spending plus rent (rent is a bill, not a swipe). */
export function spentSoFar() {
  const tx = state.transactions.reduce((sum, t) => sum + t.amount, 0);
  return Math.round((tx + RENT) * 100) / 100;
}

export function spentByCategory() {
  const out = {};
  for (const t of state.transactions) out[t.category] = (out[t.category] || 0) + t.amount;
  out.housing = (out.housing || 0) + RENT;
  return out;
}

export function totalBudgeted() {
  return Object.values(state.budgets).reduce((a, b) => a + b, 0);
}

export function billsDueSoon() {
  return state.bills.filter((b) => !b.paid);
}

export function billsPaidTotal() {
  return state.bills.filter((b) => b.paid).reduce((a, b) => a + b.amount, 0);
}
