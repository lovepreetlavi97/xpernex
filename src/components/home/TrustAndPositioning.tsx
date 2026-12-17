import { BrainCircuit, Workflow, Code2 } from "lucide-react";

const capabilities = [
  {
    icon: BrainCircuit,
    title: "AI-Powered Intelligence",
    description:
      "Practical AI systems that understand your business data, assist customers, and surface actionable insights.",
  },
  {
    icon: Workflow,
    title: "Business Automation",
    description:
      "Streamline repetitive workflows, enquiries, and operational tasks so your team can focus on high-value work.",
  },
  {
    icon: Code2,
    title: "Custom Software Engineering",
    description:
      "Scalable web applications, backend systems, and APIs engineered cleanly around your exact business requirements.",
  },
];

export default function TrustAndPositioning() {
  return (
    <section className="py-12 lg:py-16 bg-[#0D1220] border-y border-[rgba(148,163,184,0.16)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
            Technology That Works for Your Business.
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            We combine engineering expertise, practical AI, and business
            understanding to create solutions that solve real operational
            challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-[#111827] border border-[rgba(148,163,184,0.16)] p-7 hover:border-[#2563EB]/50 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5 text-[#60A5FA]" />
                </div>
                <h3 className="text-lg font-semibold text-[#F8FAFC] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

