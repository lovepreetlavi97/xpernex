import { Gem, ShoppingCart, Building2, Rocket, Check } from "lucide-react";

const industries = [
  {
    icon: Gem,
    title: "Jewellery and Retail",
    items: [
      "Product catalogue automation",
      "AI-powered customer assistance",
      "Inventory management",
      "Customer relationship management",
      "Sales and order workflows",
    ],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce",
    items: [
      "Online storefronts",
      "AI product discovery",
      "Order automation",
      "Customer support",
    ],
  },
  {
    icon: Building2,
    title: "Small and Medium Businesses",
    items: [
      "Business automation",
      "Workflow management",
      "Digital transformation",
      "Centralized operations",
    ],
  },
  {
    icon: Rocket,
    title: "Startups",
    items: [
      "MVP development",
      "SaaS product engineering",
      "AI integrations",
      "Scalable backend architecture",
    ],
  },
];

export default function IndustriesSection() {
  return (
    <section id="industries" className="py-12 lg:py-16 bg-[#080B12] scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
            Industry Solutions
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
            Technology Built Around Your Industry.
          </h2>
          <p className="text-base text-[#94A3B8]">
            We tailor our software and AI systems to the real-world workflows of
            the businesses we serve.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry) => {
            const Icon = industry.icon;
            return (
              <div
                key={industry.title}
                className="rounded-2xl bg-[#111827] border border-[rgba(148,163,184,0.16)] p-6 hover:border-[#2563EB]/50 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#0D1220] border border-[rgba(148,163,184,0.16)] flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5 text-[#60A5FA]" />
                </div>
                <h3 className="text-lg font-semibold text-[#F8FAFC] mb-4">
                  {industry.title}
                </h3>
                <ul className="space-y-2.5">
                  {industry.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-[#94A3B8]"
                    >
                      <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

