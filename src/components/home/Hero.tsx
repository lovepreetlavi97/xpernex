"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  MessageSquare,
  BarChart3,
  Package,
  GitBranch,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#080B12] pt-8 pb-12 lg:pt-12 lg:pb-16">
      {/* Subtle Background Grid & Restrained Lighting */}
      <div className="absolute inset-0 grid-overlay opacity-40 pointer-events-none" />
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full opacity-20 blur-[120px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.45) 0%, rgba(56,189,248,0.15) 50%, transparent 80%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-7"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D1220] border border-[rgba(148,163,184,0.16)] text-xs font-medium text-[#60A5FA]">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>XPERNEX — Intelligent Technology. Real Business Impact.</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F8FAFC] leading-[1.1]">
              Build Smarter Businesses with{" "}
              <span className="bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#2563EB] bg-clip-text text-transparent">
                AI.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-xl">
              XPERNEX builds intelligent software, AI-powered automation, and
              connected business systems that help companies simplify operations,
              engage customers, and scale confidently.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link
                href="/#solutions"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm sm:text-base transition-all shadow-lg shadow-[#2563EB]/25 hover:shadow-[#2563EB]/40"
              >
                Explore Our Solutions
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact?intent=consultation"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#111827] hover:bg-[#1E293B] text-[#F8FAFC] border border-[rgba(148,163,184,0.16)] font-semibold text-sm sm:text-base transition-all"
              >
                Book a Free Consultation
              </Link>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#94A3B8]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#38BDF8]" />
                AI-Powered Automation
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#38BDF8]" />
                Custom Software Systems
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#38BDF8]" />
                Connected Digital Infrastructure
              </span>
            </div>
          </motion.div>

          {/* Right Column: Intelligent Business Ecosystem Product Visual */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-6 relative"
          >
            {/* Futuristic Ambient Halo */}
            <div
              className="absolute -inset-1 rounded-3xl opacity-35 blur-xl pointer-events-none"
              style={{
                background:
                  "linear-gradient(135deg, rgba(37,99,235,0.45), rgba(56,189,248,0.25), rgba(37,99,235,0.1))",
              }}
            />
            <div className="relative rounded-2xl bg-[#0D1220]/90 backdrop-blur-2xl border border-[#38BDF8]/25 p-4 sm:p-6 shadow-[0_0_50px_rgba(37,99,235,0.18)] overflow-hidden">
              {/* Top Light Beam */}
              <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent opacity-80" />
              {/* Top Window Bar */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[rgba(148,163,184,0.16)]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                  <span className="ml-2 text-xs font-mono text-[#94A3B8]">
                    xpernex-ecosystem-demo
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#2563EB]/15 text-[#60A5FA] border border-[#38BDF8]/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] animate-pulse" />
                  Interactive Preview
                </span>
              </div>

              {/* Ecosystem Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* 1. AI Assistant & Customer Conversation */}
                <div className="sm:col-span-2 rounded-xl bg-[#111827] border border-[rgba(148,163,184,0.16)] p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-[#2563EB]/20 flex items-center justify-center">
                        <Bot className="w-4 h-4 text-[#60A5FA]" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#F8FAFC]">
                          AI Sales Assistant
                        </p>
                        <p className="text-[11px] text-[#94A3B8]">
                          Customer Conversation Interface
                        </p>
                      </div>
                    </div>
                    <MessageSquare className="w-4 h-4 text-[#38BDF8]" />
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-end">
                      <div className="bg-[#2563EB] text-white px-3 py-2 rounded-lg rounded-tr-none max-w-[85%]">
                        Do you have silver anklets in stock?
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="bg-[#0D1220] border border-[rgba(148,163,184,0.16)] text-[#F8FAFC] px-3 py-2 rounded-lg rounded-tl-none max-w-[90%]">
                        Yes! Here are 3 matching 925 sterling silver anklets from
                        our connected catalogue.
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Product Catalogue Card */}
                <div className="rounded-xl bg-[#111827] border border-[rgba(148,163,184,0.16)] p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#F8FAFC] inline-flex items-center gap-1.5">
                      <Package className="w-3.5 h-3.5 text-[#38BDF8]" />
                      Catalogue Sync
                    </span>
                    <span className="text-[10px] text-[#60A5FA] bg-[#2563EB]/10 px-2 py-0.5 rounded">
                      Demo Data
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#0D1220] border border-[rgba(148,163,184,0.12)] flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-[#F8FAFC]">
                        925 Silver Anklet
                      </p>
                      <p className="text-[11px] text-[#94A3B8]">
                        SKU: SLV-ANK-04
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#38BDF8]">
                      ₹2,450
                    </span>
                  </div>
                </div>

                {/* 3. Business Analytics */}
                <div className="rounded-xl bg-[#111827] border border-[rgba(148,163,184,0.16)] p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#F8FAFC] inline-flex items-center gap-1.5">
                      <BarChart3 className="w-3.5 h-3.5 text-[#38BDF8]" />
                      Business Analytics
                    </span>
                    <span className="text-[10px] text-[#94A3B8]">Sample</span>
                  </div>
                  <div className="flex items-end gap-1.5 h-12 pt-1">
                    {[35, 55, 45, 70, 65, 88, 95].map((h, idx) => (
                      <div
                        key={idx}
                        className="flex-1 rounded-t bg-gradient-to-t from-[#2563EB]/60 to-[#38BDF8]/80"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>

                {/* 4. Connected Workflow Elements */}
                <div className="sm:col-span-2 rounded-xl bg-[#111827] border border-[rgba(148,163,184,0.16)] p-3.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <GitBranch className="w-4 h-4 text-[#60A5FA]" />
                    <span className="text-xs font-medium text-[#F8FAFC]">
                      Connected Workflow
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-[#94A3B8]">
                    <span className="px-2 py-1 rounded bg-[#0D1220] border border-[rgba(148,163,184,0.14)]">
                      Enquiry
                    </span>
                    <span>→</span>
                    <span className="px-2 py-1 rounded bg-[#0D1220] border border-[rgba(148,163,184,0.14)]">
                      Catalogue Lookup
                    </span>
                    <span>→</span>
                    <span className="px-2 py-1 rounded bg-[#2563EB]/15 text-[#60A5FA] border border-[#2563EB]/30">
                      Order / Handover
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
