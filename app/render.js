// render.js — one job: turn the household's numbers into HTML strings.
// No state lives here; main.js owns the live transaction list and re-renders.

import { HOUSEHOLD, CATEGORIES, GROUP_LABEL, GROUP_TARGET, GOALS, DEBT, BLS_2023, GUIDES } from './data.js';
import { money, categoryRows, groupSpent, totalSpent, split, healthScore, goalProgress } from './calc.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function kpisHTML(txns) {
  const income = HOUSEHOLD.takeHome;
  const spent = totalSpent(txns);
  const saved = groupSpent('savings', txns);
  const rate = ((saved / income) * 100).toFixed(1);
  const score = healthScore(txns);
  const left = income - spent;
  return `
  <section class="kpis" aria-label="November at a glance">
    <div class="kpi"><span class="kpi-label">Take-home pay</span><strong>${money(income)}</strong><span class="kpi-sub">November 2026</span></div>
    <div class="kpi"><span class="kpi-label">Spent so far</span><strong>${money(spent)}</strong><span class="kpi-sub">${((spent / income) * 100).toFixed(0)}% of pay</span></div>
    <div class="kpi"><span class="kpi-label">Saved &amp; extra debt</span><strong>${money(saved)}</strong><span class="kpi-sub">${rate}% savings rate</span></div>
    <div class="kpi"><span class="kpi-label">Left to assign</span><strong>${money(left)}</strong><span class="kpi-sub">give every dollar a job</span></div>
    <div class="kpi score"><span class="kpi-label">Budget health</span><strong>${score.total}<span class="of">/100</span></strong><span class="kpi-sub">${score.total >= 80 ? 'Excellent' : score.total >= 60 ? 'Good — one fix away' : 'Needs work'}</span></div>
  </section>`;
}

function donutHTML(txns) {
  const s = split(txns);
  const n = s.needs.share, w = s.wants.share, v = s.savings.share, u = s.unassigned.share;
  const style = `background: conic-gradient(#1f5c46 0 ${n}%, #d97706 ${n}% ${n + w}%, #2563eb ${n + w}% ${n + w + v}%, #e5e0d5 ${n + w + v}% 100%)`;
  return `
  <div class="donut-wrap">
    <div class="donut" style="${style}"><div class="donut-hole"><span>${money(totalSpent(txns))}</span><small>spent of ${money(HOUSEHOLD.takeHome)}</small></div></div>
    <ul class="legend">
      <li><i class="sw needs"></i>Needs — ${money(s.needs.spent)} · ${n.toFixed(0)}% (target 50%)</li>
      <li><i class="sw wants"></i>Wants — ${money(s.wants.spent)} · ${w.toFixed(0)}% (target 30%)</li>
      <li><i class="sw savings"></i>Savings &amp; debt — ${money(s.savings.spent)} · ${v.toFixed(0)}% (target 20%)</li>
      <li><i class="sw unassigned"></i>Unassigned — ${money(s.unassigned.spent)} · ${u.toFixed(0)}%</li>
    </ul>
  </div>`;
}

function categoryBarsHTML(txns) {
  return categoryRows(txns)
    .map((r) => {
      const over = r.spent > r.budget;
      return `<a class="bar-row" href="#/category/${r.id}">
        <span class="bar-name">${esc(r.name)}</span>
        <span class="bar-track"><span class="bar-fill ${r.group} ${over ? 'over' : ''}" style="width:${Math.min(100, r.pct)}%"></span></span>
        <span class="bar-nums">${money(r.spent)} <small>of ${money(r.budget)}</small></span>
        <span class="bar-pct ${over ? 'over' : ''}">${r.pct}%</span>
      </a>`;
    })
    .join('');
}

function goalsHTML(goals) {
  return goals
    .map((g) => {
      const pct = goalProgress(g);
      return `<article class="goal-card">
        <h3>${esc(g.name)}</h3>
        <p class="goal-nums"><strong>${money(g.saved)}</strong> of ${money(g.target)} <span>· ${pct}%</span></p>
        <div class="goal-track"><span class="goal-fill" style="width:${pct}%"></span></div>
        <p class="goal-note">${esc(g.note)}</p>
        <div class="goal-actions"><button data-goal-add="${g.id}" data-amount="100">+ $100</button><button data-goal-add="${g.id}" data-amount="25">+ $25</button><a href="#/goals">Details</a></div>
      </article>`;
    })
    .join('');
}

export function dashboardHTML(txns, goals) {
  const recent = [...txns].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  const s = split(txns);
  return `
  ${kpisHTML(txns)}
  <div class="callout"><strong>$${s.unassigned.spent.toLocaleString()} is unassigned.</strong> The Riveras spent less than they planned in almost every category. Move $800 to the emergency fund and it jumps from 1.9 to 2.2 months of cover. <a href="#/planner">Open the planner →</a></div>
  <section class="panel"><h2>Where the money went — 50/30/20</h2>${donutHTML(txns)}</section>
  <section class="panel"><h2>By category — spent vs budget</h2><div class="bars">${categoryBarsHTML(txns)}</div>
  <p class="fine">Every category is under budget this month. Housing is closest at 97% — rent leaves little room.</p></section>
  <section class="panel"><h2>Savings goals</h2><div class="goal-grid">${goalsHTML(goals)}</div></section>
  <section class="panel"><h2>Latest spending</h2>
    <table class="txns"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead><tbody>
    ${recent.map((t) => `<tr><td>${t.date.slice(5)}</td><td>${esc(t.what)}</td><td>${esc(CATEGORIES.find((c) => c.id === t.category).name)}</td><td class="num">${money(t.amount)}</td></tr>`).join('')}
    </tbody></table>
    <p class="more"><a href="#/expenses">See all ${txns.length} transactions →</a></p>
  </section>`;
}

export function plannerHTML(txns) {
  const income = HOUSEHOLD.takeHome;
  const s = split(txns);
  const rows = ['needs', 'wants', 'savings']
    .map((g) => {
      const target = (GROUP_TARGET[g] / 100) * income;
      const diff = s[g].spent - target;
      const verdict = g === 'savings'
        ? (diff >= 0 ? 'On target — nice.' : `${money(-diff)} short of the 20% target.`)
        : (diff <= 0 ? `${money(-diff)} under target — good.` : `${money(diff)} over target — trim here first.`);
      return `<tr><td>${GROUP_LABEL[g]}</td><td>${GROUP_TARGET[g]}%</td><td>${money(target)}</td><td>${money(s[g].spent)}</td><td class="${diff > 0 && g !== 'savings' ? 'bad' : diff < 0 && g === 'savings' ? 'bad' : 'good'}">${verdict}</td></tr>`;
    })
    .join('');
  return `
  ${kpisHTML(txns)}
  <section class="panel"><h2>Your 50/30/20 planner</h2>
  <p>Type your monthly take-home pay and the planner splits it by the 50/30/20 rule — 50% needs, 30% wants, 20% savings and extra debt payments — then compares it with what the Riveras actually spent.</p>
  <label class="field">Monthly take-home pay <input id="plan-income" type="number" min="0" step="50" value="${income}"></label>
  <div class="plan-grid">
    <div class="plan-card needs"><h3>Needs · 50%</h3><strong id="plan-needs">$${Math.round(income * 0.5).toLocaleString()}</strong><span>rent, groceries, transport, bills</span></div>
    <div class="plan-card wants"><h3>Wants · 30%</h3><strong id="plan-wants">$${Math.round(income * 0.3).toLocaleString()}</strong><span>dining out, streaming, trips</span></div>
    <div class="plan-card savings"><h3>Savings · 20%</h3><strong id="plan-savings">$${Math.round(income * 0.2).toLocaleString()}</strong><span>emergency fund, extra debt</span></div>
  </div>
  <table class="txns"><thead><tr><th>Bucket</th><th>Rule</th><th>Target</th><th>Riveras spent</th><th>Verdict</th></tr></thead><tbody>${rows}</tbody></table>
  <p class="fine">The rule comes from Elizabeth Warren’s All Your Worth. If needs run over 50% — as they do for most renters — shrink wants first; never shrink the savings line to make the math work.</p>
  </section>`;
}

export function expensesHTML(txns, filter = 'all', query = '', sort = 'date') {
  let list = [...txns];
  if (filter !== 'all') list = list.filter((t) => t.category === filter);
  if (query) list = list.filter((t) => (t.what + ' ' + t.note).toLowerCase().includes(query.toLowerCase()));
  list.sort((a, b) => (sort === 'amount' ? b.amount - a.amount : sort === 'amount-asc' ? a.amount - b.amount : b.date.localeCompare(a.date) || b.amount - a.amount));
  const chips = [{ id: 'all', name: 'All' }, ...CATEGORIES]
    .map((c) => `<a class="chip ${filter === c.id ? 'on' : ''}" href="#/expenses/${c.id}">${esc(c.name)}</a>`)
    .join('');
  return `
  <section class="panel"><h2>Expenses — November 2026</h2>
  <p>${list.length} of ${txns.length} transactions · ${money(list.reduce((s, t) => s + t.amount, 0))} shown</p>
  <div class="chips">${chips}</div>
  <div class="tools"><label>Search <input id="exp-search" type="search" placeholder="e.g. groceries" value="${esc(query)}"></label>
  <label>Sort <select id="exp-sort"><option value="date" ${sort === 'date' ? 'selected' : ''}>Newest first</option><option value="amount" ${sort === 'amount' ? 'selected' : ''}>Largest first</option><option value="amount-asc" ${sort === 'amount-asc' ? 'selected' : ''}>Smallest first</option></select></label></div>
  <table class="txns"><thead><tr><th>Date</th><th>What</th><th>Category</th><th>Note</th><th class="num">Amount</th><th></th></tr></thead><tbody>
  ${list.map((t) => `<tr><td>${t.date.slice(5)}</td><td>${esc(t.what)}</td><td>${esc(CATEGORIES.find((c) => c.id === t.category).name)}</td><td class="muted">${esc(t.note)}</td><td class="num">${money(t.amount)}</td><td><button class="del" data-del="${t.id}" title="Remove">×</button></td></tr>`).join('') || '<tr><td colspan="6">Nothing matches — try another search.</td></tr>'}
  </tbody></table></section>
  <section class="panel"><h2>Add an expense</h2>
  <form id="add-expense" class="add-form">
    <label>Date <input name="date" type="date" value="2026-11-28" required></label>
    <label>What <input name="what" type="text" placeholder="e.g. Weekly shop" required></label>
    <label>Category <select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></label>
    <label>Amount ($) <input name="amount" type="number" min="1" step="1" placeholder="85" required></label>
    <button type="submit">Add expense</button>
  </form><p class="fine">Added expenses update the totals, the dashboard and the 50/30/20 split right away.</p></section>`;
}

export function goalsPageHTML(goals, txns) {
  const fund = goals.find((g) => g.id === 'emergency');
  return `
  ${kpisHTML(txns)}
  <section class="panel"><h2>Savings goals</h2><div class="goal-grid">${goalsHTML(goals)}</div></section>
  <section class="panel"><h2>Emergency fund — the math</h2>
  <p>The Riveras’ essential spending runs <strong>$3,237 a month</strong>. A 3-month fund is <strong>$9,711</strong>; a 6-month fund is <strong>$19,422</strong>. They have <strong>${money(fund.saved)}</strong> — <strong>${(fund.saved / 3237).toFixed(1)} months</strong> of cover. Their unassigned <strong>$1,449</strong> this month would take it to 2.4 months in one move.</p>
  <p class="fine">Keep the fund in a separate high-yield savings account — close enough to reach in a day, far enough that you never spend it by accident.</p></section>
  <section class="panel"><h2>Debt — ${esc(DEBT.name)}</h2>
  <p>Balance <strong>${money(DEBT.balance)}</strong> at <strong>${DEBT.apr}% APR</strong>. Minimum payment ${money(DEBT.minimum)} a month; the Riveras pay <strong>${money(DEBT.minimum + DEBT.extra)}</strong>. ${esc(DEBT.note)}</p></section>`;
}

export function guidesHTML() {
  return `
  <section class="panel"><h2>Guides — budgeting that actually works</h2>
  ${GUIDES.map((g) => `<article class="guide" id="guide-${g.id}"><h3>${esc(g.title)}</h3><p>${esc(g.body)}</p></article>`).join('')}
  </section>
  <section class="panel"><h2>How the average American household spends — 2023</h2>
  <p class="fine">U.S. Bureau of Labor Statistics, Consumer Expenditure Survey. Average annual spending $77,280; average income before taxes $101,805.</p>
  <table class="txns"><thead><tr><th>Category</th><th class="num">Per year</th><th class="num">Share</th></tr></thead><tbody>
  ${BLS_2023.map((r) => `<tr><td>${esc(r.category)}</td><td class="num">${money(r.annual)}</td><td class="num">${r.share}%</td></tr>`).join('')}
  <tr class="total-row"><td>Total</td><td class="num">$77,280</td><td class="num">100%</td></tr>
  </tbody></table></section>`;
}

export function categoryPageHTML(catId, txns) {
  const cat = CATEGORIES.find((c) => c.id === catId);
  if (!cat) return '<section class="panel"><h2>Category not found</h2><p><a href="#/expenses">Back to all expenses →</a></p></section>';
  const list = txns.filter((t) => t.category === catId).sort((a, b) => b.date.localeCompare(a.date));
  const spent = list.reduce((s, t) => s + t.amount, 0);
  const pct = Math.round((spent / cat.budget) * 100);
  return `
  <section class="panel"><h2>${esc(cat.name)}</h2>
  <p>${esc(cat.note)} · ${GROUP_LABEL[cat.group]} bucket · budget ${money(cat.budget)} a month.</p>
  <p><strong>${money(spent)} spent</strong> (${pct}% of budget) · <strong>${money(cat.budget - spent)} left</strong></p>
  <div class="bar-track big"><span class="bar-fill ${cat.group}" style="width:${Math.min(100, pct)}%"></span></div>
  <table class="txns"><thead><tr><th>Date</th><th>What</th><th>Note</th><th class="num">Amount</th></tr></thead><tbody>
  ${list.map((t) => `<tr><td>${t.date.slice(5)}</td><td>${esc(t.what)}</td><td class="muted">${esc(t.note)}</td><td class="num">${money(t.amount)}</td></tr>`).join('')}
  </tbody></table>
  <p class="more"><a href="#/expenses">← All expenses</a> · <a href="#/">Dashboard →</a></p></section>`;
}

export function scoreNoteHTML(txns) {
  const s = healthScore(txns);
  return `<p class="fine">Budget health ${s.total}/100 = savings rate ${s.parts.savings}/40 (saving ${s.savingsRate.toFixed(1)}% of pay) + needs share ${s.parts.needs}/25 (${s.needsShare.toFixed(1)}% of pay) + wants share ${s.parts.wants}/15 (${s.wantsShare.toFixed(1)}%) + emergency fund ${s.parts.fund}/20 (${s.months.toFixed(1)} months of essentials).</p>`;
}
