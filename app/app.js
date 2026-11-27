// app.js — the entry point: hash routing, section switching, and wiring
// every button and form on the page to the store. No framework, no fetch.
import {
  getState, addTransaction, deleteTransaction, setBudget,
  toggleBillPaid, addToGoal, resetDemo,
} from './store.js';
import {
  viewDashboard, viewTransactions, viewBudgets, viewBills, viewGoals, viewReports,
} from './views.js';

const mount = document.getElementById('view');
const txFilter = { q: '', cat: 'all' };

const routes = {
  '': viewDashboard,
  transactions: () => viewTransactions(txFilter),
  budgets: viewBudgets,
  bills: viewBills,
  goals: viewGoals,
  reports: viewReports,
};

function render() {
  const hash = (location.hash || '#/').replace(/^#\/?/, '').split('?')[0];
  const view = routes[hash] || viewDashboard;
  mount.innerHTML = view();
  for (const link of document.querySelectorAll('[data-nav]')) {
    link.classList.toggle('active', link.dataset.nav === (hash || 'dashboard') || (hash === '' && link.dataset.nav === 'dashboard'));
  }
  wirePage(hash);
  window.scrollTo(0, 0);
}

function wirePage(hash) {
  if (hash === 'transactions') wireTransactions();
  if (hash === 'budgets') wireBudgets();
  if (hash === 'bills') wireBills();
  if (hash === 'goals') wireGoals();
}

function wireTransactions() {
  const form = document.getElementById('add-tx');
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const data = new FormData(form);
    const amount = Number(data.get('amount'));
    if (!amount || amount <= 0) return;
    addTransaction({
      date: String(data.get('date') || '2026-11-26'),
      merchant: String(data.get('merchant') || '').trim() || 'Untitled purchase',
      category: String(data.get('category')),
      amount: Math.round(amount * 100) / 100,
    });
    render();
  });

  const search = document.getElementById('tx-search');
  search.addEventListener('input', () => {
    txFilter.q = search.value;
    const pos = search.selectionStart;
    render();
    const again = document.getElementById('tx-search');
    again.focus();
    again.setSelectionRange(pos, pos);
  });

  document.getElementById('tx-cat').addEventListener('change', (ev) => {
    txFilter.cat = ev.target.value;
    render();
  });

  for (const btn of mount.querySelectorAll('[data-del]')) {
    btn.addEventListener('click', () => {
      deleteTransaction(btn.dataset.del);
      render();
    });
  }
}

function wireBudgets() {
  for (const btn of mount.querySelectorAll('[data-save-budget]')) {
    btn.addEventListener('click', () => {
      const input = mount.querySelector(`[data-budget="${btn.dataset.saveBudget}"]`);
      const value = Number(input.value);
      if (Number.isFinite(value) && value >= 0) {
        setBudget(btn.dataset.saveBudget, value);
        render();
      }
    });
  }
}

function wireBills() {
  for (const btn of mount.querySelectorAll('[data-bill]')) {
    btn.addEventListener('click', () => {
      toggleBillPaid(btn.dataset.bill);
      render();
    });
  }
}

function wireGoals() {
  for (const btn of mount.querySelectorAll('[data-goal-add]')) {
    btn.addEventListener('click', () => {
      const input = mount.querySelector(`[data-goal-amt="${btn.dataset.goalAdd}"]`);
      const value = Number(input.value);
      if (Number.isFinite(value) && value > 0) {
        addToGoal(btn.dataset.goalAdd, value);
        render();
      }
    });
  }
}

document.getElementById('reset-demo').addEventListener('click', () => {
  if (window.confirm('Reset Porchlight Budget to the November demo figures?')) {
    resetDemo();
    render();
  }
});

window.addEventListener('hashchange', render);
render();
