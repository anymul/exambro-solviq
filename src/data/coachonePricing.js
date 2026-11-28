// CoachOne plan limits and features, shared by the CoachOne page and /coachone/pricing.
// true = included, false = not included, a string = included at that level or value.
export const PRICING_COMPARISON_GROUPS = [
    {
        category: "Core Limits & Capacity",
        rows: [
            { feature: "Price", starter: "₹999/mo", growth: "₹1,999/mo", scale: "₹4,499/mo", enterprise: "Custom" },
            { feature: "Students", starter: "Up to 75", growth: "Up to 200", scale: "Up to 500", enterprise: "500+" },
            { feature: "Batches", starter: "Up to 5", growth: "Up to 15", scale: "Unlimited", enterprise: "Unlimited" },
            { feature: "Teachers/Admins", starter: "2", growth: "5", scale: "15", enterprise: "Custom" },
        ]
    },
    {
        category: "Coaching & Student Management",
        rows: [
            { feature: "Student Management", starter: true, growth: true, scale: true, enterprise: true },
            { feature: "Batch Management", starter: true, growth: true, scale: true, enterprise: true },
            { feature: "Attendance", starter: true, growth: true, scale: true, enterprise: true },
            { feature: "Student Portal", starter: true, growth: true, scale: true, enterprise: true },
        ]
    },
    {
        category: "Tests & Question Bank",
        rows: [
            { feature: "MCQ Tests", starter: "Unlimited", growth: "Unlimited", scale: "Unlimited", enterprise: "Unlimited" },
            { feature: "MCQ DPP", starter: "Unlimited", growth: "Unlimited", scale: "Unlimited", enterprise: "Unlimited" },
            { feature: "Question Bank", starter: true, growth: true, scale: true, enterprise: true },
            { feature: "Test Scheduling", starter: true, growth: true, scale: true, enterprise: true },
            { feature: "Subjective Tests", starter: true, growth: true, scale: true, enterprise: true },
        ]
    },
    {
        category: "AI Handwritten Evaluation",
        rows: [
            { feature: "AI Handwritten Evaluation", starter: "₹1.50/page", growth: "₹1.50/page", scale: "₹1.50/page", enterprise: "₹1.50/page" },
            { feature: "Step-wise Marking", starter: true, growth: true, scale: true, enterprise: true },
            { feature: "AI Feedback", starter: true, growth: true, scale: true, enterprise: true },
            { feature: "Teacher Review/Override", starter: true, growth: true, scale: true, enterprise: true },
        ]
    },
    {
        category: "Analytics & Mistake Tracking",
        rows: [
            { feature: "Student Analytics", starter: "Basic", growth: "Advanced", scale: "Advanced+", enterprise: "Custom" },
            { feature: "Batch Analytics", starter: "Basic", growth: "Advanced", scale: "Advanced+", enterprise: "Custom" },
            { feature: "Chapter/Topic Analytics", starter: false, growth: true, scale: true, enterprise: true },
            { feature: "Mistake Analysis", starter: "Basic", growth: true, scale: "Advanced", enterprise: "Advanced" },
            { feature: "At-risk Student Detection", starter: false, growth: true, scale: true, enterprise: true },
            { feature: "Performance Trends", starter: "Basic", growth: true, scale: "Advanced", enterprise: "Advanced" },
        ]
    },
    {
        category: "Reports & Parent Communication",
        rows: [
            { feature: "Automated Student Reports", starter: "Basic", growth: true, scale: true, enterprise: true },
            { feature: "Automated Parent Reports", starter: false, growth: true, scale: true, enterprise: true },
            { feature: "WhatsApp Reports", starter: false, growth: true, scale: true, enterprise: true },
        ]
    },
    {
        category: "Institute Website & Admissions (CRM)",
        rows: [
            { feature: "Institute Microsite", starter: true, growth: true, scale: true, enterprise: true },
            { feature: "Admission Enquiry Forms", starter: true, growth: true, scale: true, enterprise: true },
            { feature: "Lead Management / CRM", starter: "Basic", growth: true, scale: "Advanced", enterprise: "Custom" },
            { feature: "Follow-up Tracking", starter: false, growth: true, scale: true, enterprise: true },
            { feature: "Admission Conversion Analytics", starter: false, growth: true, scale: true, enterprise: true },
            { feature: "Google Reviews Booster", starter: true, growth: true, scale: true, enterprise: true },
            { feature: "Local SEO Booster", starter: "Basic", growth: true, scale: "Advanced", enterprise: "Advanced" },
            { feature: "SEO Analytics", starter: false, growth: true, scale: true, enterprise: true },
        ]
    },
    {
        category: "AI Smart Features",
        rows: [
            { feature: "AI Test Generation", starter: false, growth: true, scale: true, enterprise: true },
            { feature: "Smart Practice Recommendations", starter: false, growth: true, scale: true, enterprise: true },
            { feature: "Automated Performance Insights", starter: false, growth: true, scale: "Advanced", enterprise: "Advanced" },
        ]
    },
    {
        category: "Scale, Branding & Support",
        rows: [
            { feature: "API Access", starter: false, growth: false, scale: "Limited", enterprise: true },
            { feature: "Custom Branding", starter: false, growth: false, scale: true, enterprise: true },
            { feature: "Multiple Branches", starter: false, growth: false, scale: true, enterprise: true },
            { feature: "Dedicated Onboarding", starter: false, growth: false, scale: true, enterprise: true },
            { feature: "Priority Support", starter: "Standard", growth: "Standard", scale: "Priority", enterprise: "Dedicated" },
        ]
    }
];
