export type NavItem = {
  label: string;
  href: string;
};

export type Service = {
  slug: string;
  name: string;
  price: string;
  delivery: string;
  summary: string;
  bestFor: string;
  includes: string[];
  notIncluded: string[];
};

export type Plan = {
  name: string;
  price: string;
  summary: string;
  delivery: string;
  popular?: boolean;
  features: string[];
};

export type FindingPriority = "High" | "Medium" | "Low";

export type Finding = {
  id: string;
  category: string;
  title: string;
  priority: FindingPriority;
  screen: string;
  observation: string;
  impact: string;
  evidence: string;
  recommendation: string;
};
