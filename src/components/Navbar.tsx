"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ArrowRight,
  Home,
  Layers,
  Bot,
  Building2,
  Info,
  Mail,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "/", icon: Home },
  { name: "Solutions", href: "/#solutions", icon: Layers },
  { name: "Products", href: "/products", icon: Bot },
  { name: "Industries", href: "/#industries", icon: Building2 },
  { name: "About", href: "/about", icon: Info },
  { name: "Contact", href: "/contact", icon: Mail },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? "bg-[#080B12]/85 backdrop-blur-xl border-b border-[rgba(148,163,184,0.16)] py-3.5 shadow-lg shadow-black/20"
          : "bg-[#080B12]/60 backdrop-blur-md border-b border-transparent py-5"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#38BDF8] flex items-center justify-center shadow-md shadow-[#2563EB]/20 group-hover:shadow-[#38BDF8]/30 transition-shadow">
              <span className="text-white font-bold text-lg tracking-tighter">X</span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-[#F8FAFC] leading-none">
                XPERNEX
              </span>
              <span className="text-[10px] font-medium text-[#38BDF8] tracking-wide mt-0.5">
                Intelligent Technology
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${isActive
                      ? "text-[#F8FAFC] bg-[#111827] border border-[rgba(148,163,184,0.16)]"
                      : "text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/5"
                    }`}
                >
                  <Icon className="w-4 h-4 text-[#38BDF8]" />
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/contact?intent=demo"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-all shadow-lg shadow-[#2563EB]/25 hover:shadow-[#2563EB]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              Book a Demo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-[rgba(148,163,184,0.16)] pt-4 space-y-1.5">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${isActive
                      ? "text-[#F8FAFC] bg-[#111827] border border-[rgba(148,163,184,0.16)]"
                      : "text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/5"
                    }`}
                >
                  <Icon className="w-4 h-4 text-[#38BDF8]" />
                  {link.name}
                </Link>
              );
            })}
            <div className="pt-3">
              <Link
                href="/contact?intent=demo"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-all shadow-lg shadow-[#2563EB]/25"
              >
                Book a Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
