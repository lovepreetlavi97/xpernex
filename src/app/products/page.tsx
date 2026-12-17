import type { Metadata } from "next";
import Link from "next/link";
import {
  Bot,
  BookOpen,
  Workflow,
  Database,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { getSEOMetadata } from "@/utils/seo";

export const metadata: Metadata = getSEOMetadata({
  title: "Products",
  description:
    "Explore XPERNEX products: AI Sales Assistant, AI Business Knowledge Assistant, Business Automation Platform, and Business Management Infrastructure.",
  path: "/products",
});

const products = [
  {
    id: "ai-sales-assistant",
    icon: Bot,
    status: "Flagship Product",
    title: "AI Sales Assistant",
    overview:
      "An intelligent assistant that turns customer conversations into structured product discovery and sales enquiries.",
    problem:
      "Businesses lose enquiries when customers wait too long for product details, pricing, or availability.",
    features: [
      "WhatsApp AI integration & Website AI chat",
      "Intelligent product discovery & catalogue search",
      "Real-time inventory lookup when connected",
      "Order enquiry management & human support handover",
    ],
    useCases: [
      "Jewellery retailers showcasing catalogues on WhatsApp",
      "E-commerce stores assisting shoppers with product questions",
    ],
    ctaText: "Book a Demo",
    ctaHref: "/contact?intent=demo&product=AI%20Sales%20Assistant",
  },
  {
    id: "ai-knowledge-assistant",
    icon: BookOpen,
    status: "Upcoming / Custom Deployment",
    title: "AI Business Knowledge Assistant",
    overview:
      "A centralized AI assistant trained on your internal policies, product specifications, and standard operating procedures.",
    problem:
      "Teams spend hours searching across scattered documents, spreadsheets, and chat threads for answers.",
    features: [
      "Business knowledge integration",
      "Fast, grounded answers for staff and support teams",
      "Role-aware access to internal documentation",
    ],
    useCases: [
      "Onboarding new sales and support staff",
      "Instant answers on pricing rules, warranties, and policies",
    ],
    ctaText: "Request Early Access",
    ctaHref: "/contact?intent=early-access&product=AI%20Knowledge%20Assistant",
  },
  {
    id: "automation-platform",
    icon: Workflow,
    status: "Custom Implementation",
    title: "Business Automation Platform",
    overview:
      "Connected workflow automation that links enquiries, notifications, approvals, and reporting.",
    problem:
      "Manual data entry between WhatsApp, spreadsheets, and billing tools slows down operations and introduces errors.",
    features: [
      "Automated enquiry routing and follow-ups",
      "API and webhook integrations across business tools",
      "Operational alerts and status updates",
    ],
    useCases: [
      "Automating lead capture from website to team notifications",
      "Syncing order updates across sales and operations",
    ],
    ctaText: "Discuss Automation",
    ctaHref: "/contact?service=AI%20Business%20Automation",
  },
  {
    id: "business-management",
    icon: Database,
    status: "Custom Implementation",
    title: "Business Management Infrastructure",
    overview:
      "Centralized digital systems connecting inventory, orders, customers, products, and reporting.",
    problem:
      "Disconnected tools make it hard to see stock levels, customer history, and business performance in one place.",
    features: [
      "Unified product catalogue and inventory management",
      "Customer relationship and enquiry history",
      "Order workflows and operational reporting",
    ],
    useCases: [
      "Retailers and wholesalers modernizing legacy spreadsheets",
      "Growing SMBs needing a single source of truth",
    ],
    ctaText: "Book a Consultation",
    ctaHref: "/contact?service=Business%20Management%20Systems",
  },
];

export default function ProductsPage() {
  return (
    <div className="bg-[#080B12] text-[#F8FAFC]">
      <section className="py-8 sm:py-10 border-b border-[rgba(148,163,184,0.16)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
            XPERNEX Products
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Intelligent Products &amp; Business Infrastructure.
          </h1>
          <p className="text-lg text-[#94A3B8] leading-relaxed">
            Explore our flagship AI Sales Assistant alongside our automation and
            business management systems.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <div
                key={product.id}
                id={product.id}
                className="scroll-mt-28 rounded-2xl bg-[#111827] border border-[rgba(148,163,184,0.16)] p-7 sm:p-10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#0D1220] border border-[rgba(148,163,184,0.16)] flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#38BDF8]" />
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#2563EB]/15 text-[#60A5FA] border border-[#2563EB]/30">
                        {product.status}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold">
                      {product.title}
                    </h2>
                    <p className="text-[#94A3B8] leading-relaxed">
                      {product.overview}
                    </p>

                    <div className="pt-2">
                      <h3 className="text-sm font-semibold text-[#F8FAFC] mb-1.5">
                        Problem It Solves
                      </h3>
                      <p className="text-sm text-[#94A3B8] leading-relaxed">
                        {product.problem}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-5 rounded-xl bg-[#0D1220] border border-[rgba(148,163,184,0.16)] p-6 space-y-5">
                    <div>
                      <h3 className="text-sm font-semibold text-[#F8FAFC] mb-3">
                        Key Features
                      </h3>
                      <ul className="space-y-2">
                        {product.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-sm text-[#94A3B8]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-[#F8FAFC] mb-2">
                        Use Cases
                      </h3>
                      <ul className="space-y-1.5 text-sm text-[#94A3B8]">
                        {product.useCases.map((uc) => (
                          <li key={uc}>• {uc}</li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={product.ctaHref}
                      className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-all"
                    >
                      {product.ctaText}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

