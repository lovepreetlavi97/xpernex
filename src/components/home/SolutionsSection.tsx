import Link from "next/link";
import {
  Zap,
  MessageSquareText,
  Laptop,
  Database,
  ShoppingBag,
  Plug,
  ArrowRight,
} from "lucide-react";

const solutions = [
  {
    icon: Zap,
    title: "AI Business Automation",
    description:
      "Automate repetitive business processes, customer interactions, workflows, and operational tasks using intelligent systems.",
    href: "/contact?service=AI%20Business%20Automation",
  },
  {
    icon: MessageSquareText,
    title: "AI Customer Support",
    description:
      "Build intelligent customer assistants that answer questions, understand business information, and help customers find what they need.",
    href: "/products#ai-sales-assistant",
  },
  {
    icon: Laptop,
    title: "Custom Software Development",
    description:
      "Design and develop scalable web applications, backend systems, APIs, and business platforms.",
    href: "/contact?service=Custom%20Software%20Development",
  },
  {
    icon: Database,
    title: "Business Management Systems",
    description:
      "Connect inventory, orders, customers, products, and reporting through centralized digital systems.",
    href: "/products#business-management",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce Solutions",
    description:
      "Build modern online stores with product catalogues, payments, customer experiences, and business integrations.",
    href: "/contact?service=E-commerce%20Solutions",
  },
  {
    icon: Plug,
    title: "Cloud and API Integration",
    description:
      "Connect different business applications, services, and platforms through reliable integrations.",
    href: "/contact?service=Cloud%20and%20API%20Integration",
  },
];

export default function SolutionsSection() {
  return (
    <section id="solutions" className="py-12 lg:py-16 bg-[#080B12] scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
            Our Solutions
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
            Practical Technology Built for Operational Growth.
          </h2>
          <p className="text-base text-[#94A3B8]">
            From AI-powered customer assistants to custom business software, we
            engineer systems that fit your workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution) => {
            const Icon = solution.icon;
            return (
              <div
                key={solution.title}
                className="group rounded-2xl bg-[#111827] border border-[rgba(148,163,184,0.16)] p-7 flex flex-col justify-between hover:border-[#2563EB]/60 hover:-translate-y-0.5 transition-all duration-200"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#0D1220] border border-[rgba(148,163,184,0.16)] group-hover:border-[#2563EB]/40 flex items-center justify-center mb-5 transition-colors">
                    <Icon className="w-5 h-5 text-[#38BDF8]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#F8FAFC] mb-2.5">
                    {solution.title}
                  </h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
                    {solution.description}
                  </p>
                </div>

                <Link
                  href={solution.href}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#60A5FA] hover:text-[#38BDF8] transition-colors"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

