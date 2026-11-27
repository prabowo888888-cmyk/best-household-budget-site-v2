// Seed data for Porchlight Budget: the Rivera household, November 2026.
// All figures are invented demo figures. The store keeps a copy in
// localStorage, so edits survive a reload; Reset restores these seeds.

export const MONTH = 'November 2026';

export const HOUSEHOLD = {
  name: 'The Rivera household',
  members: ['Maya & Daniel Rivera', 'two kids', 'one dog, Biscuit'],
  incomeMonthly: 5850,
  paychecks: [
    { label: 'Paycheck — Maya (Nov 1)', amount: 2925 },
    { label: 'Paycheck — Daniel (Nov 15)', amount: 2925 },
  ],
};

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#0e4f4a' },
  { id: 'groceries', label: 'Groceries', color: '#2e7d6b' },
  { id: 'dining', label: 'Dining out', color: '#e9a13b' },
  { id: 'transport', label: 'Transport', color: '#7a5c2e' },
  { id: 'utilities', label: 'Utilities', color: '#5b7fa6' },
  { id: 'health', label: 'Health', color: '#8a5a83' },
  { id: 'clothing', label: 'Clothing', color: '#b3541e' },
  { id: 'fun', label: 'Fun & kids', color: '#c25e7e' },
];

export const SEED_BUDGETS = {
  housing: 1650,
  groceries: 700,
  dining: 320,
  transport: 260,
  utilities: 310,
  health: 220,
  clothing: 150,
  fun: 180,
};

// Spent so far in November, as of the 26th. Rent is a bill, not a card swipe,
// so the transactions below cover the day-to-day spending.
export const SEED_TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', merchant: 'Green Mart groceries', category: 'groceries', amount: 96.40 },
  { id: 't02', date: '2026-11-02', merchant: 'City Fuel', category: 'transport', amount: 41.20 },
  { id: 't03', date: '2026-11-03', merchant: 'Taco Tuesday truck', category: 'dining', amount: 28.75 },
  { id: 't04', date: '2026-11-04', merchant: 'Green Mart groceries', category: 'groceries', amount: 74.15 },
  { id: 't05', date: '2026-11-05', merchant: 'Kids movie night', category: 'fun', amount: 36.00 },
  { id: 't06', date: '2026-11-06', merchant: 'Pharmacy — flu shots', category: 'health', amount: 58.00 },
  { id: 't07', date: '2026-11-07', merchant: 'Green Mart groceries', category: 'groceries', amount: 112.80 },
  { id: 't08', date: '2026-11-08', merchant: 'Bus passes (2)', category: 'transport', amount: 64.00 },
  { id: 't09', date: '2026-11-09', merchant: 'Pizza Friday', category: 'dining', amount: 34.50 },
  { id: 't10', date: '2026-11-10', merchant: 'Water bill autopay', category: 'utilities', amount: 64.00 },
  { id: 't11', date: '2026-11-11', merchant: 'Green Mart groceries', category: 'groceries', amount: 88.30 },
  { id: 't12', date: '2026-11-12', merchant: 'Internet bill', category: 'utilities', amount: 79.00 },
  { id: 't13', date: '2026-11-13', merchant: 'Thrift store — winter coats', category: 'clothing', amount: 52.40 },
  { id: 't14', date: '2026-11-14', merchant: 'Green Mart groceries', category: 'groceries', amount: 103.55 },
  { id: 't15', date: '2026-11-15', merchant: 'Lunch with coworkers', category: 'dining', amount: 18.90 },
  { id: 't16', date: '2026-11-16', merchant: 'City Fuel', category: 'transport', amount: 38.60 },
  { id: 't17', date: '2026-11-17', merchant: 'Dentist copay', category: 'health', amount: 45.00 },
  { id: 't18', date: '2026-11-18', merchant: 'Green Mart groceries', category: 'groceries', amount: 91.20 },
  { id: 't19', date: '2026-11-19', merchant: 'Board game night snacks', category: 'fun', amount: 22.45 },
  { id: 't20', date: '2026-11-20', merchant: 'Phone bill', category: 'utilities', amount: 96.00 },
  { id: 't21', date: '2026-11-21', merchant: 'Green Mart groceries', category: 'groceries', amount: 117.65 },
  { id: 't22', date: '2026-11-22', merchant: 'Sunday brunch', category: 'dining', amount: 41.30 },
  { id: 't23', date: '2026-11-23', merchant: 'Kids shoes', category: 'clothing', amount: 47.90 },
  { id: 't24', date: '2026-11-24', merchant: 'Electric bill', category: 'utilities', amount: 128.00 },
  { id: 't25', date: '2026-11-25', merchant: 'Green Mart groceries', category: 'groceries', amount: 69.80 },
  { id: 't26', date: '2026-11-26', merchant: 'Thanksgiving pie ingredients', category: 'groceries', amount: 24.60 },
];

export const SEED_BILLS = [
  { id: 'b1', name: 'Rent', amount: 1650, due: '2026-11-01', paid: true, note: 'Landlord transfer' },
  { id: 'b2', name: 'Electric', amount: 128, due: '2026-11-08', paid: true, note: 'City Power' },
  { id: 'b3', name: 'Internet', amount: 79, due: '2026-11-12', paid: true, note: 'Fiber 200 Mbps' },
  { id: 'b4', name: 'Water', amount: 64, due: '2026-11-18', paid: true, note: 'City Water' },
  { id: 'b5', name: 'Phone (2 lines)', amount: 96, due: '2026-11-20', paid: true, note: 'Mobile carrier' },
  { id: 'b6', name: 'Car insurance', amount: 142, due: '2026-11-25', paid: false, note: 'Due tomorrow' },
  { id: 'b7', name: 'Gym membership', amount: 45, due: '2026-11-28', paid: false, note: 'Family plan' },
  { id: 'b8', name: 'Streaming bundle', amount: 22, due: '2026-11-30', paid: false, note: 'Movies + music' },
];

export const SEED_GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 6000, saved: 4350, note: 'Six months of rent, nearly there' },
  { id: 'g2', name: 'Summer road trip', target: 2400, saved: 1150, note: 'Gas, motels and ice cream stops' },
  { id: 'g3', name: 'Bikes for the kids', target: 900, saved: 410, note: 'Two bikes + helmets by spring' },
  { id: 'g4', name: 'Holiday gifts', target: 600, saved: 285, note: 'Grandparents, teachers, cousins' },
];

// Total household spending (all categories) for the last six months.
export const SEED_HISTORY = [
  { month: 'Jun', spent: 3280 },
  { month: 'Jul', spent: 3540 },
  { month: 'Aug', spent: 3410 },
  { month: 'Sep', spent: 3690 },
  { month: 'Oct', spent: 3575 },
  { month: 'Nov', spent: 0 }, // filled in live from this month's transactions + rent
];

export function seedState() {
  return {
    budgets: { ...SEED_BUDGETS },
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    bills: SEED_BILLS.map((b) => ({ ...b })),
    goals: SEED_GOALS.map((g) => ({ ...g })),
  };
}
