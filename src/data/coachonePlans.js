// CoachOne coaching plans as numbers, shared by the plan finder on /coachone/pricing and the schema.
// Keep these in step with PRICING_COMPARISON_GROUPS in coachonePricing.js and the cards in CoachOneGuide.jsx.
// Above the Scale limits the price is custom (Enterprise), so it has no number here.
export const AI_PAGE_RATE = 1.5; // rupees per answer page checked, on every plan

export const PLAN_TIERS = [
    { id: 'starter', name: 'Starter', monthly: 999, students: 75, batches: 5, admins: 2 },
    { id: 'growth', name: 'Growth', monthly: 1999, students: 200, batches: 15, admins: 5 },
    { id: 'scale', name: 'Scale', monthly: 4499, students: 500, batches: Infinity, admins: 15 },
];

// The smallest plan that holds the student count and the batch count, plus the month's AI checking cost.
// Returns { enterprise: true } above the Scale limits, and null when the student count is not a positive number.
export function recommendPlan({ students, batches = 0, pages = 0 }) {
    const s = Math.floor(Number(students));
    if (!Number.isFinite(s) || s < 1) return null;
    const b = Math.max(0, Math.floor(Number(batches)) || 0);
    const p = Math.max(0, Math.floor(Number(pages)) || 0);
    const plan = PLAN_TIERS.find((t) => s <= t.students && b <= t.batches);
    if (!plan) return { enterprise: true, students: s };
    const aiCost = p * AI_PAGE_RATE;
    return { enterprise: false, plan, students: s, batches: b, pages: p, aiCost, total: plan.monthly + aiCost };
}
