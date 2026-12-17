import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HomeCTA() {
  return (
    <section className="py-12 lg:py-16 bg-[#0D1220] border-t border-[rgba(148,163,184,0.16)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="rounded-3xl bg-[#111827] border border-[rgba(148,163,184,0.16)] p-8 sm:p-14 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 50% 0%, rgba(37,99,235,0.45) 0%, transparent 70%)",
            }}
          />
          <div className="relative space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
              Ready to Make Your Business Smarter?
            </h2>
            <p className="text-base sm:text-lg text-[#94A3B8] max-w-2xl mx-auto">
              Let&apos;s explore how AI, automation, and modern software can
              transform your business.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/contact?intent=consultation"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm sm:text-base transition-all shadow-lg shadow-[#2563EB]/25"
              >
                Book a Free Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0D1220] hover:bg-[#1E293B] text-[#F8FAFC] border border-[rgba(148,163,184,0.16)] font-semibold text-sm sm:text-base transition-all"
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

