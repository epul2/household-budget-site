// calc.js — one job: turn the household's lines into the numbers the site
// shows. Pure functions, no DOM. Every figure comes from data.js.

import { CATEGORIES, TRANSACTIONS, HOUSEHOLD, GOALS } from './data.js';

export function money(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}

export function moneyCents(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function categorySpent(categoryId, txns = TRANSACTIONS) {
  return txns.filter((t) => t.category === categoryId).reduce((s, t) => s + t.amount, 0);
}

export function groupSpent(group, txns = TRANSACTIONS) {
  const ids = CATEGORIES.filter((c) => c.group === group).map((c) => c.id);
  return txns.filter((t) => ids.includes(t.category)).reduce((s, t) => s + t.amount, 0);
}

export function groupBudget(group) {
  return CATEGORIES.filter((c) => c.group === group).reduce((s, c) => s + c.budget, 0);
}

export function totalSpent(txns = TRANSACTIONS) {
  return txns.reduce((s, t) => s + t.amount, 0);
}

// The 50/30/20 split of take-home pay, actual this month.
export function split(txns = TRANSACTIONS) {
  const income = HOUSEHOLD.takeHome;
  const out = {};
  for (const g of ['needs', 'wants', 'savings']) {
    const spent = groupSpent(g, txns);
    out[g] = { spent, share: (spent / income) * 100, budget: groupBudget(g) };
  }
  out.unassigned = { spent: income - totalSpent(txns), share: ((income - totalSpent(txns)) / income) * 100 };
  return out;
}

// Budget health score, 0–100, shown on the dashboard and explained in the
// footer: savings rate (40), needs share (25), wants share (15), emergency
// fund in months of essentials (20). A household that saves nothing scores
// low on purpose.
export function healthScore(txns = TRANSACTIONS) {
  const income = HOUSEHOLD.takeHome;
  const savingsRate = (groupSpent('savings', txns) / income) * 100;
  const needsShare = (groupSpent('needs', txns) / income) * 100;
  const wantsShare = (groupSpent('wants', txns) / income) * 100;
  const essentials = groupSpent('needs', txns);
  const fund = GOALS.find((g) => g.id === 'emergency').saved;
  const months = essentials > 0 ? fund / essentials : 0;

  const savingsPts = Math.min(40, (savingsRate / 25) * 40);
  const needsPts = needsShare <= 50 ? 25 : needsShare <= 55 ? 20 : needsShare <= 60 ? 12 : 5;
  const wantsPts = wantsShare <= 30 ? 15 : wantsShare <= 40 ? 8 : 0;
  const fundPts = Math.min(20, (months / 6) * 20);
  const total = Math.round(savingsPts + needsPts + wantsPts + fundPts);
  return {
    total,
    parts: {
      savings: Math.round(savingsPts),
      needs: needsPts,
      wants: wantsPts,
      fund: Math.round(fundPts),
    },
    savingsRate,
    needsShare,
    wantsShare,
    months,
  };
}

export function goalProgress(goal) {
  return Math.min(100, Math.round((goal.saved / goal.target) * 100));
}

export function categoryRows(txns = TRANSACTIONS) {
  return CATEGORIES.map((c) => {
    const spent = categorySpent(c.id, txns);
    return { ...c, spent, left: c.budget - spent, pct: c.budget > 0 ? Math.round((spent / c.budget) * 100) : 0 };
  });
}
