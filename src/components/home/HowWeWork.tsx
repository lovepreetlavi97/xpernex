const steps = [
  {
    number: "01",
    title: "Understand",
    description: "We understand your business, challenges, and goals.",
  },
  {
    number: "02",
    title: "Strategize",
    description:
      "We identify the right technology and automation opportunities.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We engineer and integrate a solution around your requirements.",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "We monitor, optimize, and improve the solution as your business grows.",
  },
];

export default function HowWeWork() {
  return (
    <section className="py-12 lg:py-16 bg-[#0D1220] border-y border-[rgba(148,163,184,0.16)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
            How We Work
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
            A Clear, Engineering-Led Process.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl bg-[#111827] border border-[rgba(148,163,184,0.16)] p-7 relative"
            >
              <span className="inline-block text-xs font-mono font-bold text-[#38BDF8] bg-[#2563EB]/15 border border-[#2563EB]/30 px-2.5 py-1 rounded-md mb-5">
                {step.number}
              </span>
              <h3 className="text-xl font-semibold text-[#F8FAFC] mb-2.5">
                {step.title}
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

