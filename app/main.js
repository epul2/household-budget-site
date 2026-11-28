// main.js — one job: routing and the controls that change state.
// Hash routes: #/ dashboard, #/planner, #/expenses[/<category>],
// #/goals, #/guides, #/category/<id>. State lives in memory only.

import { TRANSACTIONS, GOALS, CATEGORIES } from './data.js';
import {
  dashboardHTML,
  plannerHTML,
  expensesHTML,
  goalsPageHTML,
  guidesHTML,
  categoryPageHTML,
  scoreNoteHTML,
} from './render.js';

const app = document.getElementById('app');
const footerNote = document.getElementById('score-note');

// The live lists: a copy of the sample data, so adding, deleting or
// topping up a goal changes the totals on every page.
let txns = TRANSACTIONS.map((t) => ({ ...t }));
let goals = GOALS.map((g) => ({ ...g }));
let expFilter = 'all';
let expQuery = '';
let expSort = 'date';

function route() {
  const hash = (location.hash || '#/').slice(2);
  const [page, arg] = hash.split('/');
  let html = '';
  if (page === '' || page === undefined) html = dashboardHTML(txns, goals);
  else if (page === 'planner') html = plannerHTML(txns);
  else if (page === 'expenses') html = expensesHTML(txns, arg || expFilter, expQuery, expSort);
  else if (page === 'goals') html = goalsPageHTML(goals, txns);
  else if (page === 'guides') html = guidesHTML();
  else if (page === 'category') html = categoryPageHTML(arg, txns);
  else html = dashboardHTML(txns, goals);
  app.innerHTML = html;
  footerNote.innerHTML = scoreNoteHTML(txns);
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('on', a.getAttribute('href') === '#/' + (page || ''));
  });
  wire();
  window.scrollTo(0, 0);
}

function wire() {
  // Planner: re-split the income live as the user types.
  const income = document.getElementById('plan-income');
  if (income) {
    income.addEventListener('input', () => {
      const v = Math.max(0, Number(income.value) || 0);
      const set = (id, x) => {
        const el = document.getElementById(id);
        if (el) el.textContent = '$' + Math.round(x).toLocaleString('en-US');
      };
      set('plan-needs', v * 0.5);
      set('plan-wants', v * 0.3);
      set('plan-savings', v * 0.2);
    });
  }

  // Expenses: search and sort, kept across re-renders.
  const search = document.getElementById('exp-search');
  if (search) {
    search.addEventListener('input', () => {
      expQuery = search.value;
      const pos = search.selectionStart;
      route();
      const again = document.getElementById('exp-search');
      if (again) {
        again.focus();
        again.setSelectionRange(pos, pos);
      }
    });
  }
  const sort = document.getElementById('exp-sort');
  if (sort) sort.addEventListener('change', () => {
    expSort = sort.value;
    route();
  });

  // Add an expense: validates, appends, re-renders everywhere.
  const form = document.getElementById('add-expense');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const amount = Number(data.get('amount'));
      if (!amount || amount <= 0) return;
      txns.push({
        id: 'u' + Date.now(),
        date: String(data.get('date') || '2026-11-28'),
        category: String(data.get('category')),
        what: String(data.get('what')).trim(),
        amount,
        note: 'Added by you',
      });
      expFilter = 'all';
      expQuery = '';
      location.hash = '#/expenses';
      route();
    });
  }

  // Delete a transaction.
  app.querySelectorAll('[data-del]').forEach((b) => {
    b.addEventListener('click', () => {
      txns = txns.filter((t) => t.id !== b.dataset.del);
      route();
    });
  });

  // Top up a savings goal.
  app.querySelectorAll('[data-goal-add]').forEach((b) => {
    b.addEventListener('click', () => {
      const g = goals.find((x) => x.id === b.dataset.goalAdd);
      if (g) g.saved += Number(b.dataset.amount);
      route();
    });
  });
}

window.addEventListener('hashchange', route);
route();
