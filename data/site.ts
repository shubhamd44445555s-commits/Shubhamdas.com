import type { Finding, NavItem, Plan, Service } from "@/types/site";

export const siteConfig = {
  name: "Shubham Das",
  domain: "shubhamdas.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://shubhamdas.com",
  email: "contact@shubhamdas.com",
  role: "UX Auditor & Product Tester for AI and SaaS Startups",
  profileImage: "/shubham-das-enhanced.png",
  paymentMethod: "PayPal",
  location: "India",
  description:
    "Structured UX audits, product testing, bug reports, and actionable recommendations for AI and SaaS startups.",
  socials: {
    instagram: "",
    linkedin: "",
    x: ""
  }
};

export const navItems: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Process", href: "/process" },
  { label: "Sample Audit", href: "/sample-audit" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" }
];

export const services: Service[] = [
  {
    slug: "first-impression-audit",
    name: "First Impression Audit",
    price: "$19",
    delivery: "2-3 business days",
    summary:
      "A focused review of the public experience and one important user journey.",
    bestFor: "Founders who want a quick outside view before sharing a product more widely.",
    includes: [
      "Homepage clarity review",
      "CTA and navigation review",
      "One key flow",
      "5-7 prioritized findings",
      "Annotated screenshots",
      "Written summary"
    ],
    notIncluded: [
      "Full product QA",
      "Security testing",
      "Complex multi-role workflows"
    ]
  },
  {
    slug: "ux-product-audit",
    name: "UX & Product Audit",
    price: "$79",
    delivery: "4-6 business days",
    summary:
      "A deeper review of onboarding, navigation, core flows, consistency, and functional behavior.",
    bestFor: "Early-stage AI and SaaS teams improving activation and first-use clarity.",
    includes: [
      "Desktop and mobile review",
      "Signup and onboarding",
      "Core user journey",
      "UX and UI findings",
      "Functional bug reports",
      "Prioritized PDF report"
    ],
    notIncluded: [
      "Automated penetration testing",
      "Guaranteed discovery of every possible defect",
      "Implementation work"
    ]
  },
  {
    slug: "launch-readiness-audit",
    name: "Launch Readiness Audit",
    price: "$149",
    delivery: "6-8 business days",
    summary:
      "A comprehensive pre-launch review for major releases, public launches, or Product Hunt preparation.",
    bestFor: "Teams preparing a larger launch and wanting the critical path tested carefully.",
    includes: [
      "Full journey review",
      "Critical path testing",
      "Mobile and desktop testing",
      "Bug documentation",
      "Conversion friction analysis",
      "Screen-recorded walkthrough",
      "One focused retest"
    ],
    notIncluded: [
      "Load testing",
      "Security audit",
      "Unlimited retesting"
    ]
  }
];

export const plans: Plan[] = services.map((service) => ({
  name: service.name,
  price: service.price,
  summary: service.summary,
  delivery: service.delivery,
  popular: service.slug === "ux-product-audit",
  features: service.includes
}));

export const faqs = [
  {
    question: "What types of products do you test?",
    answer:
      "I focus on AI products, SaaS tools, web apps, landing pages, onboarding flows, dashboards, and launch-ready product journeys."
  },
  {
    question: "Do you need access to my full production environment?",
    answer:
      "No. A limited test environment, free account, temporary test user, or scoped invitation is usually enough."
  },
  {
    question: "How do you handle login credentials?",
    answer:
      "Use a temporary test account or invitation wherever possible. Never send a founder's personal password or unnecessary production-admin access through the form."
  },
  {
    question: "What does the final delivery include?",
    answer:
      "Delivery depends on the selected scope, but usually includes a prioritized report, annotated screenshots, bug details, and practical recommendations."
  },
  {
    question: "Can you test both mobile and desktop?",
    answer:
      "Yes. The UX & Product Audit and Launch Readiness Audit include both mobile and desktop review unless the scope says otherwise."
  },
  {
    question: "Do you fix the issues too?",
    answer:
      "The service is focused on testing and reporting. Implementation can be discussed separately, but it is not included by default."
  },
  {
    question: "How does payment work?",
    answer:
      "Scope, delivery date, and final price are confirmed first. Payment is then handled manually through PayPal."
  },
  {
    question: "Can you retest after changes are made?",
    answer:
      "Yes. Launch Readiness includes one focused retest. Other scopes can add a retest after the initial report."
  }
];

export const sampleFindings: Finding[] = [
  {
    id: "FP-H01",
    category: "Onboarding",
    title: "Onboarding progress is unclear",
    priority: "High",
    screen: "Signup -> onboarding",
    observation:
      "The flow asks for setup details without showing how many steps remain or why each answer matters.",
    impact:
      "New users may feel trapped in setup and abandon before reaching the first useful workflow.",
    evidence:
      "Tested on Chrome desktop and a 390px mobile viewport during first-time onboarding.",
    recommendation:
      "Add a compact step indicator, name the current step, and explain how each answer improves the generated workflow."
  },
  {
    id: "FP-H02",
    category: "Core flow",
    title: "Primary workflow action competes with secondary controls",
    priority: "High",
    screen: "Create workflow",
    observation:
      "The primary Create Workflow button has similar weight to secondary actions in the same toolbar.",
    impact:
      "Users may hesitate during the most important activation moment because the next step is not visually dominant.",
    evidence:
      "Observed on desktop and mobile while creating the first workflow.",
    recommendation:
      "Increase primary action contrast, reduce secondary button emphasis, and keep the action visible after validation passes."
  },
  {
    id: "FP-H03",
    category: "Error recovery",
    title: "Failed generation has no recovery path",
    priority: "High",
    screen: "AI generation result",
    observation:
      "When generation fails, the message explains that something went wrong but does not offer retry, edit, or support options.",
    impact:
      "Users can lose work and trust at a sensitive point in the product experience.",
    evidence:
      "Reproduced once on Chrome desktop by interrupting network connectivity during generation.",
    recommendation:
      "Persist input, show a retry action, include plain-language failure copy, and offer a fallback save state."
  },
  {
    id: "FP-M01",
    category: "Mobile usability",
    title: "Mobile navigation hides the workflow library",
    priority: "Medium",
    screen: "Mobile dashboard",
    observation:
      "The workflow library is available on desktop but becomes buried behind two mobile menu interactions.",
    impact:
      "Returning users may struggle to continue recent work from a phone.",
    evidence:
      "Tested at 390px and 360px viewport widths.",
    recommendation:
      "Add a persistent Library action in the mobile dashboard header or bottom action area."
  },
  {
    id: "FP-M02",
    category: "Content clarity",
    title: "Empty-state copy does not explain the next step",
    priority: "Medium",
    screen: "Workflow library empty state",
    observation:
      "The empty state says there are no workflows but does not suggest the best first action.",
    impact:
      "A first-time user has to infer what to do next instead of being guided into activation.",
    evidence:
      "Observed on a new account before creating the first workflow.",
    recommendation:
      "Replace passive empty-state copy with one sentence of value, one primary action, and a small example."
  },
  {
    id: "FP-L01",
    category: "Interface consistency",
    title: "Button labels vary across similar actions",
    priority: "Low",
    screen: "Dashboard and export modal",
    observation:
      "The same action is labeled Save, Save Workflow, and Add to Library in different places.",
    impact:
      "The inconsistency is small, but it adds unnecessary interpretation effort over repeated use.",
    evidence:
      "Observed across three screens during the core workflow.",
    recommendation:
      "Choose one verb pattern for persistent workflow actions and apply it across the product."
  }
];

export const caseStudies = [
  {
    title: "AI Writing Product",
    subtitle: "Onboarding and output flow",
    context:
      "A demonstration review of a writing tool's first-use journey from signup to first generated draft.",
    friction:
      "The setup flow collected context before showing a useful example, creating hesitation.",
    recommendation:
      "Move a live sample output earlier and ask only for the minimum context needed to generate the first draft.",
    categories: ["Onboarding", "Activation", "AI output clarity"]
  },
  {
    title: "Productivity SaaS",
    subtitle: "Workspace setup and task creation",
    context:
      "A demonstration audit of team setup, project creation, and first task completion.",
    friction:
      "The product asked for team structure before the user understood the workspace model.",
    recommendation:
      "Start with a personal sample project, then introduce team structure once the user has seen value.",
    categories: ["Workspace setup", "Navigation", "Empty states"]
  },
  {
    title: "Marketing Landing Page",
    subtitle: "Clarity, conversion, and mobile UX",
    context:
      "A demonstration review of public messaging, CTA hierarchy, and mobile readability.",
    friction:
      "The hero made the category sound impressive but did not make the concrete outcome clear.",
    recommendation:
      "Rewrite the first screen around the user's job-to-be-done and give one primary CTA priority.",
    categories: ["Message clarity", "Conversion", "Mobile layout"]
  }
];

export const auditStages = [
  "Understand scope",
  "Test real journey",
  "Stress interactions",
  "Prioritize findings",
  "Deliver report"
];
