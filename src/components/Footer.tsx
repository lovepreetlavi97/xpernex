import Link from "next/link";
import { Mail, Phone, Globe, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0D1220] border-t border-[rgba(148,163,184,0.16)] text-[#94A3B8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#38BDF8] flex items-center justify-center">
                <span className="text-white font-bold text-base tracking-tighter">X</span>
              </div>
              <span className="text-lg font-bold tracking-tight text-[#F8FAFC]">
                XPERNEX
              </span>
            </Link>
            <p className="text-sm text-[#F8FAFC] font-medium">
              Intelligent Technology. Real Business Impact.
            </p>
            <p className="text-sm leading-relaxed text-[#94A3B8]">
              Building AI-powered software, intelligent automation systems, and connected digital infrastructure for modern businesses.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-[#F8FAFC] uppercase tracking-wider mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-[#F8FAFC] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#solutions" className="hover:text-[#F8FAFC] transition-colors">
                  Our Solutions
                </Link>
              </li>
              <li>
                <Link href="/#industries" className="hover:text-[#F8FAFC] transition-colors">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#F8FAFC] transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F8FAFC] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-sm font-semibold text-[#F8FAFC] uppercase tracking-wider mb-4">
              Solutions
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/#solutions" className="hover:text-[#F8FAFC] transition-colors">
                  AI Automation
                </Link>
              </li>
              <li>
                <Link href="/products#ai-sales-assistant" className="hover:text-[#F8FAFC] transition-colors">
                  AI Sales Assistant
                </Link>
              </li>
              <li>
                <Link href="/#solutions" className="hover:text-[#F8FAFC] transition-colors">
                  Custom Software
                </Link>
              </li>
              <li>
                <Link href="/#solutions" className="hover:text-[#F8FAFC] transition-colors">
                  Business Management Systems
                </Link>
              </li>
              <li>
                <Link href="/#solutions" className="hover:text-[#F8FAFC] transition-colors">
                  E-commerce Development
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-[#F8FAFC] uppercase tracking-wider mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:xpernex@gmail.com"
                  className="inline-flex items-center gap-2.5 hover:text-[#F8FAFC] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>xpernex@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+919876467697"
                  className="inline-flex items-center gap-2.5 hover:text-[#F8FAFC] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>+91 9876467697</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919876467697"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#F8FAFC] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>WhatsApp: +91 9876467697</span>
                </a>
              </li>
              <li>
                <a
                  href="https://xpernex.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#F8FAFC] transition-colors"
                >
                  <Globe className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>https://xpernex.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[rgba(148,163,184,0.16)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>© 2026 XPERNEX. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#F8FAFC] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#F8FAFC] transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookies" className="hover:text-[#F8FAFC] transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
