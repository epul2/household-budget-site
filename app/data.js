// data.js — one job: hold every figure the site shows.
// Sample household: Maya & Dan Rivera, take-home pay $6,400 a month.
// Every transaction is a real line in their November 2026 budget;
// category totals below are the sums of these lines, not invented.

export const HOUSEHOLD = {
  name: 'The Rivera Family',
  members: 'Maya & Dan, two kids',
  month: 'November 2026',
  takeHome: 6400,
  incomes: [
    { source: 'Maya — school nurse, after tax', amount: 3900 },
    { source: 'Dan — delivery driver, after tax', amount: 2500 },
  ],
};

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', group: 'needs', budget: 1950, note: 'Rent, insurance, upkeep' },
  { id: 'food', name: 'Food & groceries', group: 'needs', budget: 720, note: 'Groceries and food at home' },
  { id: 'transport', name: 'Transport', group: 'needs', budget: 520, note: 'Gas, insurance, transit' },
  { id: 'utilities', name: 'Utilities & phone', group: 'needs', budget: 310, note: 'Electric, internet, phones' },
  { id: 'health', name: 'Health', group: 'needs', budget: 240, note: 'Pharmacy, dentist, copays' },
  { id: 'fun', name: 'Fun & dining out', group: 'wants', budget: 640, note: 'Restaurants, streaming, outings' },
  { id: 'shopping', name: 'Shopping & household', group: 'wants', budget: 420, note: 'Clothes, home goods, gifts' },
  { id: 'savings', name: 'Savings & extra debt', group: 'savings', budget: 1280, note: 'Auto-transfer and extra card payment' },
];

export const GROUP_LABEL = { needs: 'Needs', wants: 'Wants', savings: 'Savings & debt' };
export const GROUP_TARGET = { needs: 50, wants: 30, savings: 20 };

export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', category: 'housing', what: 'November rent', amount: 1850, note: 'Due the 1st, autopay' },
  { id: 't02', date: '2026-11-03', category: 'housing', what: "Renter's insurance", amount: 42, note: 'Monthly premium' },
  { id: 't03', date: '2026-11-02', category: 'food', what: 'Weekly shop — Market Street', amount: 148, note: 'Groceries for the week' },
  { id: 't04', date: '2026-11-07', category: 'food', what: 'Weekly shop — Market Street', amount: 132, note: 'Groceries for the week' },
  { id: 't05', date: '2026-11-14', category: 'food', what: 'Weekly shop — Corner Mart', amount: 96, note: 'Smaller top-up shop' },
  { id: 't06', date: '2026-11-21', category: 'food', what: 'Weekly shop — Market Street', amount: 121, note: 'Groceries for the week' },
  { id: 't07', date: '2026-11-26', category: 'food', what: 'Thanksgiving groceries', amount: 115, note: 'Turkey, sides, pie' },
  { id: 't08', date: '2026-11-05', category: 'transport', what: 'Gas — Shell', amount: 58, note: "Dan's car" },
  { id: 't09', date: '2026-11-12', category: 'transport', what: 'Gas — Shell', amount: 61, note: "Maya's car" },
  { id: 't10', date: '2026-11-19', category: 'transport', what: 'Gas — Shell', amount: 49, note: "Dan's car" },
  { id: 't11', date: '2026-11-10', category: 'transport', what: 'Car insurance', amount: 132, note: 'Two cars, monthly' },
  { id: 't12', date: '2026-11-08', category: 'transport', what: 'Metro card top-up', amount: 64, note: "Kids' school transit" },
  { id: 't13', date: '2026-11-09', category: 'utilities', what: 'Electric bill', amount: 96, note: 'October usage' },
  { id: 't14', date: '2026-11-11', category: 'utilities', what: 'Internet', amount: 65, note: 'Monthly plan' },
  { id: 't15', date: '2026-11-15', category: 'utilities', what: 'Two phone plans', amount: 110, note: 'Maya + Dan' },
  { id: 't16', date: '2026-11-06', category: 'health', what: 'Pharmacy — prescriptions', amount: 38, note: 'Monthly refill' },
  { id: 't17', date: '2026-11-17', category: 'health', what: 'Dentist copay', amount: 60, note: "Dan's checkup" },
  { id: 't18', date: '2026-11-07', category: 'fun', what: 'Dinner out — Taco Place', amount: 64, note: 'Family Friday' },
  { id: 't19', date: '2026-11-13', category: 'fun', what: 'Pizza night', amount: 58, note: 'Takeout' },
  { id: 't20', date: '2026-11-20', category: 'fun', what: 'Dinner out — Noodle House', amount: 72, note: 'Date night' },
  { id: 't21', date: '2026-11-05', category: 'fun', what: 'Streaming (2 services)', amount: 32, note: 'Monthly' },
  { id: 't22', date: '2026-11-14', category: 'fun', what: 'Movie night', amount: 46, note: 'Tickets + popcorn' },
  { id: 't23', date: '2026-11-16', category: 'fun', what: "Kids' soccer fees", amount: 85, note: 'Winter season' },
  { id: 't24', date: '2026-11-11', category: 'shopping', what: 'Winter coats (2)', amount: 120, note: 'Kids outgrew theirs' },
  { id: 't25', date: '2026-11-18', category: 'shopping', what: 'Household — cleaning, bulbs', amount: 64, note: 'Target run' },
  { id: 't26', date: '2026-11-22', category: 'shopping', what: 'Birthday gift — grandma', amount: 45, note: '' },
  { id: 't27', date: '2026-11-24', category: 'shopping', what: 'Books — library sale', amount: 28, note: '' },
  { id: 't28', date: '2026-11-01', category: 'savings', what: 'Auto-transfer to savings', amount: 900, note: 'Moves on payday' },
  { id: 't29', date: '2026-11-15', category: 'savings', what: 'Extra card payment', amount: 200, note: 'On top of the minimum' },
];

export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', target: 10000, saved: 6200, note: '3–6 months of essentials. Covers 1.9 months today.' },
  { id: 'vacation', name: 'Family vacation — June 2027', target: 2400, saved: 1050, note: 'Beach trip, 4 people, 5 nights.' },
  { id: 'car', name: 'Next car down payment', target: 5000, saved: 1800, note: 'Current car is 11 years old.' },
  { id: 'christmas', name: 'Christmas fund', target: 600, saved: 450, note: 'Gifts and the tree, due in December.' },
];

export const DEBT = {
  name: 'Credit card balance',
  balance: 2400,
  apr: 24,
  minimum: 65,
  extra: 200,
  note: 'Paying $200 extra a month clears it in about 10 months; paying only the $65 minimum would take over 5 years and cost about $2,000 in interest.',
};

// How the average American household spent in 2023 —
// U.S. Bureau of Labor Statistics, Consumer Expenditure Survey (USDL-24-1862).
// Average annual expenditures $77,280; average income before taxes $101,805.
export const BLS_2023 = [
  { category: 'Housing', annual: 25436, share: 32.9 },
  { category: 'Transportation', annual: 13174, share: 17.0 },
  { category: 'Food', annual: 9985, share: 12.9 },
  { category: 'Personal insurance & pensions', annual: 9560, share: 12.4 },
  { category: 'Healthcare', annual: 6159, share: 8.0 },
  { category: 'Entertainment', annual: 3635, share: 4.7 },
  { category: 'Apparel & services', annual: 2040, share: 2.6 },
  { category: 'Everything else', annual: 7291, share: 9.4 },
];

export const GUIDES = [
  {
    id: 'fifty-thirty-twenty',
    title: 'The 50/30/20 rule',
    body: 'Split take-home pay three ways: 50% for needs (rent, groceries, transport, bills), 30% for wants (dining out, streaming, trips), 20% for savings and extra debt payments. It comes from Elizabeth Warren’s book All Your Worth. The Riveras land at 51% needs, 10% wants and 17% savings this month — needs a touch over, savings a touch under, wants well under.',
  },
  {
    id: 'emergency-fund',
    title: 'Build a 3–6 month emergency fund',
    body: 'Your emergency fund should cover 3–6 months of essential spending — not income, spending. The Riveras’ essentials run $3,237 a month, so a full fund is $9,711–$19,422. They have $6,200 saved, or 1.9 months. The $1,449 they left unassigned this month would take it to 2.4 months in one move.',
  },
  {
    id: 'average-household',
    title: 'How the average household spends',
    body: 'The Bureau of Labor Statistics’ 2023 Consumer Expenditure Survey puts average household spending at $77,280 a year: housing 32.9%, transportation 17.0%, food 12.9%, personal insurance and pensions 12.4%, healthcare 8.0%, entertainment 4.7%. If housing eats far more than a third of your spending, that — not coffee — is the line to fix first.',
  },
  {
    id: 'pay-yourself-first',
    title: 'Pay yourself first',
    body: 'Move savings on payday, before spending starts — not with whatever is left at month’s end, because nothing is ever left. The Riveras auto-transfer $900 to savings on the 1st, the same day rent goes out. Automating one transfer beats twelve monthly decisions to save.',
  },
  {
    id: 'snowball-avalanche',
    title: 'Snowball vs avalanche',
    body: 'Two ways to kill debt. Avalanche: pay the highest interest rate first — it saves the most money. Snowball: pay the smallest balance first — the quick wins keep you going. With one card at 24% APR and a $2,400 balance, the Riveras’ $200 extra payment clears it in about 10 months; paying only the $65 minimum would take over 5 years. The method matters most when you owe on several cards.',
  },
];
