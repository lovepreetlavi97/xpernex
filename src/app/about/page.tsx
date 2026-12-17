import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Target, Eye, Cpu, ShieldCheck } from "lucide-react";
import { getSEOMetadata } from "@/utils/seo";

export const metadata: Metadata = getSEOMetadata({
  title: "About XPERNEX",
  description:
    "Engineering the next generation of intelligent businesses. Learn about XPERNEX's mission, vision, engineering philosophy, and practical approach to AI and automation.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="bg-[#080B12] text-[#F8FAFC]">
      {/* Hero */}
      <section className="py-20 lg:py-24 border-b border-[rgba(148,163,184,0.16)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
            About XPERNEX
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
            Engineering the Next Generation of Intelligent Businesses.
          </h1>
          <p className="text-lg text-[#94A3B8] leading-relaxed">
            XPERNEX is an AI technology and business automation company focused
            on helping businesses modernize their operations through AI-powered
            software, intelligent automation, custom applications, and connected
            digital infrastructure.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[#0D1220] border-b border-[rgba(148,163,184,0.16)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl bg-[#111827] border border-[rgba(148,163,184,0.16)] p-8 space-y-4">
            <div className="w-11 h-11 rounded-xl bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center">
              <Target className="w-5 h-5 text-[#60A5FA]" />
            </div>
            <h2 className="text-2xl font-bold">Our Mission</h2>
            <p className="text-[#94A3B8] leading-relaxed">
              Our mission is to make advanced technology practical, accessible,
              and valuable for businesses—starting with small and medium-sized
              enterprises, jewellery retailers and wholesalers, e-commerce
              brands, and growing startups.
            </p>
          </div>

          <div className="rounded-2xl bg-[#111827] border border-[rgba(148,163,184,0.16)] p-8 space-y-4">
            <div className="w-11 h-11 rounded-xl bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center">
              <Eye className="w-5 h-5 text-[#38BDF8]" />
            </div>
            <h2 className="text-2xl font-bold">Our Vision</h2>
            <p className="text-[#94A3B8] leading-relaxed">
              Our vision is to build intelligent business systems that help
              companies operate smarter, serve customers better, and grow
              faster—delivering real operational impact across India and global
              SaaS markets.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy & Approach */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl bg-[#111827] border border-[rgba(148,163,184,0.16)] p-8 space-y-4">
            <div className="w-11 h-11 rounded-xl bg-[#0D1220] border border-[rgba(148,163,184,0.16)] flex items-center justify-center">
              <Cpu className="w-5 h-5 text-[#60A5FA]" />
            </div>
            <h2 className="text-xl font-bold">Our Engineering Philosophy</h2>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              We believe software should be reliable, maintainable, and built
              around real workflows. Instead of over-engineering or chasing
              trends, we focus on clean architecture, connected data, and
              measurable operational clarity.
            </p>
          </div>

          <div className="rounded-2xl bg-[#111827] border border-[rgba(148,163,184,0.16)] p-8 space-y-4">
            <div className="w-11 h-11 rounded-xl bg-[#0D1220] border border-[rgba(148,163,184,0.16)] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-[#38BDF8]" />
            </div>
            <h2 className="text-xl font-bold">Our Approach to AI &amp; Automation</h2>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              AI is most effective when connected to accurate business data—your
              product catalogue, customer enquiries, and operational rules. We
              design AI assistants and automation pipelines with clear human
              handover and honest boundaries.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0D1220] border-t border-[rgba(148,163,184,0.16)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl font-bold">
            Let&apos;s Discuss Your Business Goals
          </h2>
          <p className="text-[#94A3B8]">
            XPERNEX — Intelligent Technology. Real Business Impact.
          </p>
          <Link
            href="/contact?intent=consultation"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold transition-all"
          >
            Book a Free Consultation
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
