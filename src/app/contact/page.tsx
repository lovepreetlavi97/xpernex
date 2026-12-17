"use client";

import { useState } from "react";
import { Mail, Phone, MessageCircle, Send, CheckCircle2, AlertCircle } from "lucide-react";

const serviceOptions = [
  "AI Sales Assistant",
  "AI Business Automation",
  "AI Customer Support",
  "Custom Software Development",
  "Business Management Systems",
  "E-commerce Solutions",
  "Cloud and API Integration",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    service: serviceOptions[0],
    description: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.fullName.trim() || !formData.email.trim() || !formData.description.trim()) {
      setStatus("error");
      setErrorMessage("Please fill in your name, business email, and project description.");
      return;
    }

    setStatus("submitting");

    try {
      const subject = encodeURIComponent(
        `[XPERNEX Enquiry] ${formData.service} - ${formData.fullName}`
      );
      const body = encodeURIComponent(
        `Full Name: ${formData.fullName}\n` +
          `Business Email: ${formData.email}\n` +
          `Phone: ${formData.phone || "Not provided"}\n` +
          `Company: ${formData.company || "Not provided"}\n` +
          `Service Required: ${formData.service}\n\n` +
          `Project Description:\n${formData.description}`
      );

      window.location.href = `mailto:xpernex@gmail.com?subject=${subject}&body=${body}`;
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage(
        "Unable to open your email client. Please email us directly at xpernex@gmail.com or message us on WhatsApp."
      );
    }
  };

  return (
    <div className="bg-[#080B12] text-[#F8FAFC] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
            Contact XPERNEX
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Let&apos;s Build Something Intelligent.
          </h1>
          <p className="text-base sm:text-lg text-[#94A3B8]">
            Tell us about your business workflows, goals, or challenges. We will
            respond with practical next steps.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#111827] border border-[rgba(148,163,184,0.16)] p-7 space-y-6">
              <h2 className="text-xl font-semibold">Direct Contact</h2>

              <div className="space-y-4 text-sm">
                <a
                  href="mailto:xpernex@gmail.com"
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#0D1220] border border-[rgba(148,163,184,0.16)] hover:border-[#2563EB]/50 transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#38BDF8] shrink-0" />
                  <div>
                    <p className="text-xs text-[#94A3B8]">Email</p>
                    <p className="font-medium text-[#F8FAFC]">xpernex@gmail.com</p>
                  </div>
                </a>

                <a
                  href="tel:+919876467697"
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#0D1220] border border-[rgba(148,163,184,0.16)] hover:border-[#2563EB]/50 transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#38BDF8] shrink-0" />
                  <div>
                    <p className="text-xs text-[#94A3B8]">Phone</p>
                    <p className="font-medium text-[#F8FAFC]">+91 9876467697</p>
                  </div>
                </a>

                <a
                  href="https://wa.me/919876467697"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#0D1220] border border-[rgba(148,163,184,0.16)] hover:border-[#2563EB]/50 transition-colors"
                >
                  <MessageCircle className="w-5 h-5 text-[#38BDF8] shrink-0" />
                  <div>
                    <p className="text-xs text-[#94A3B8]">WhatsApp</p>
                    <p className="font-medium text-[#F8FAFC]">+91 9876467697</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-[#111827] border border-[rgba(148,163,184,0.16)] p-7 sm:p-9 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-[#94A3B8] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl bg-[#0D1220] border border-[rgba(148,163,184,0.16)] text-sm text-[#F8FAFC] placeholder-[#94A3B8]/50 focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#94A3B8] mb-2">
                    Business Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#0D1220] border border-[rgba(148,163,184,0.16)] text-sm text-[#F8FAFC] placeholder-[#94A3B8]/50 focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#94A3B8] mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+91 ..."
                    className="w-full px-4 py-3 rounded-xl bg-[#0D1220] border border-[rgba(148,163,184,0.16)] text-sm text-[#F8FAFC] placeholder-[#94A3B8]/50 focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#94A3B8] mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    placeholder="Your business name"
                    className="w-full px-4 py-3 rounded-xl bg-[#0D1220] border border-[rgba(148,163,184,0.16)] text-sm text-[#F8FAFC] placeholder-[#94A3B8]/50 focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#94A3B8] mb-2">
                  Service Required
                </label>
                <select
                  value={formData.service}
                  onChange={(e) =>
                    setFormData({ ...formData, service: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#0D1220] border border-[rgba(148,163,184,0.16)] text-sm text-[#F8FAFC] focus:outline-none focus:border-[#2563EB]"
                >
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#94A3B8] mb-2">
                  Project Description *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Tell us about your current workflow, what you want to automate or build, and your timeline..."
                  className="w-full px-4 py-3 rounded-xl bg-[#0D1220] border border-[rgba(148,163,184,0.16)] text-sm text-[#F8FAFC] placeholder-[#94A3B8]/50 focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              {status === "error" && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-300">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {status === "success" && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-sm text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Your email draft has been prepared. If your email client did
                    not open, please email us directly at{" "}
                    <a href="mailto:xpernex@gmail.com" className="underline">
                      xpernex@gmail.com
                    </a>
                    .
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white font-semibold text-sm transition-all shadow-lg shadow-[#2563EB]/25"
              >
                <Send className="w-4 h-4" />
                {status === "submitting" ? "Preparing..." : "Send Enquiry"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
