import type { ReactNode } from "react";

export type NavItem = {
  label: string;
  href: string;
  isPrimary?: boolean;
};

export type Feature = {
  title: string;
  description: string;
  icon: ReactNode;
};

export type PricingPlan = {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Sign in", href: "/sign-in" },
  { label: "Get started", href: "/sign-up", isPrimary: true },
];

export const features: Feature[] = [
  {
    title: "Fast item entry",
    description:
      "Add products, stock, and services quickly with smart suggestions built for Indian inventory workflows.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7">
        <path d="M4 6h16M4 12h12M4 18h8" />
      </svg>
    ),
  },
  {
    title: "GST-ready invoices",
    description:
      "Generate invoices with HSN/SAC codes, GST breakdown, and professional templates for Indian billing.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7">
        <path d="M7 7h10M7 12h6M7 17h10" />
        <rect x="3" y="3" width="18" height="18" rx="3" />
      </svg>
    ),
  },
  {
    title: "Multi-store analytics",
    description:
      "Track sales, stock, and invoices across stores or outlets with a single consolidated dashboard.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7">
        <path d="M4 19V5h16v14M8 9h8M8 13h4" />
        <path d="M12 13v6" />
      </svg>
    ),
  },
  {
    title: "Team access",
    description:
      "Invite staff, assign roles and approvals, and keep inventory updates secure with role-based access.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7">
        <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z" />
        <path d="M6 21v-2a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v2" />
      </svg>
    ),
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    name: "Free",
    price: "INR 0",
    description: "Start your inventory journey with GST-aware billing and essential workflows.",
    features: [
      "Up to 50 items",
      "Basic invoice generation",
      "Manual stock updates",
      "1 monthly summary report",
      "Single-user access",
    ],
  },
  {
    name: "Business",
    price: "INR 4,499",
    description: "Upgrade to seamless inventory, billing, and team collaboration for Indian SMBs.",
    features: [
      "Unlimited items",
      "GST invoice templates",
      "Multi-user access",
      "Custom store reports",
      "Priority support",
    ],
    highlighted: true,
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "Can I generate GST-ready invoices?",
    answer:
      "Yes. Create invoices with GST breakdowns, HSN/SAC codes, and export them in professional formats.",
  },
  {
    question: "Does the app support UPI and payment tracking?",
    answer:
      "Track payments for UPI, NEFT, and more, then mark invoices as paid with a single click.",
  },
  {
    question: "Can I manage multiple stores or outlets?",
    answer:
      "Yes. Manage inventory and sales across stores with one dashboard and consolidated reports.",
  },
  {
    question: "How secure is my business data?",
    answer:
      "Your data stays safe with role-based access, encrypted storage, and permission controls.",
  },
  {
    question: "Is this suitable for small Indian businesses?",
    answer:
      "Absolutely. It is built for kirana stores, retailers, artisans, and growing startups in India.",
  },
  {
    question: "How quickly can I start billing customers?",
    answer:
      "Get up and running in minutes with easy setup and pre-built Indian invoice flows.",
  },
];
