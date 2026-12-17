import {
  Briefcase,
  Cpu,
  Layers,
  Network,
  Sparkles,
  RefreshCw,
} from "lucide-react";

const pillars = [
  {
    icon: Briefcase,
    title: "Business-first approach",
    description:
      "Every technical decision is grounded in measurable operational value and real business outcomes.",
  },
  {
    icon: Cpu,
    title: "Practical AI implementation",
    description:
      "We deploy AI where it genuinely saves time, improves accuracy, and helps customers—never for hype.",
  },
  {
    icon: Layers,
    title: "Scalable engineering",
    description:
      "Clean architecture and reliable codebases built to grow smoothly as your business expands.",
  },
  {
    icon: Network,
    title: "Connected business systems",
    description:
      "Unify catalogues, enquiries, inventory, and customer workflows into one cohesive infrastructure.",
  },
  {
    icon: Sparkles,
    title: "Modern user experiences",
    description:
      "Fast, intuitive interfaces designed for both your internal team and your end customers.",
  },
  {
    icon: RefreshCw,
    title: "Continuous improvement",
    description:
      "Ongoing refinement, monitoring, and iteration as your operational needs evolve.",
  },
];

export default function WhyXpernex() {
  return (
    <section className="py-12 lg:py-16 bg-[#080B12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
            Why XPERNEX
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
            More Than Software. A Technology Partner.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl bg-[#111827] border border-[rgba(148,163,184,0.16)] p-6 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0D1220] border border-[rgba(148,163,184,0.16)] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#60A5FA]" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#F8FAFC] mb-1.5">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

