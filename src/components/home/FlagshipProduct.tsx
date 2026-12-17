import Link from "next/link";
import {
  Bot,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Tag,
} from "lucide-react";

const features = [
  "WhatsApp AI integration",
  "Website AI chat",
  "Intelligent product discovery",
  "Business knowledge integration",
  "Product catalogue search",
  "Real-time inventory lookup when connected",
  "Order enquiry management",
  "Human support handover",
  "Customer conversation history",
];

const demoProducts = [
  {
    name: "Classic 925 Silver Anklet",
    sku: "SLV-ANK-101",
    price: "₹2,450",
    availability: "In Stock (Demo)",
  },
  {
    name: "Minimalist Beaded Silver Anklet",
    sku: "SLV-ANK-108",
    price: "₹1,890",
    availability: "In Stock (Demo)",
  },
];

export default function FlagshipProduct() {
  return (
    <section className="py-12 lg:py-16 bg-[#0D1220] border-y border-[rgba(148,163,184,0.16)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Details & Features */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2563EB]/15 border border-[#2563EB]/30 text-xs font-semibold text-[#60A5FA]">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Flagship Product</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
              Meet Your AI-Powered Sales Assistant.
            </h2>

            <p className="text-base text-[#94A3B8] leading-relaxed">
              Turn customer conversations into business opportunities. Our AI
              Sales Assistant helps businesses respond to customers, discover
              products, answer questions, and manage enquiries through connected
              business data.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {features.map((feature) => (
                <div key={feature} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                  <span className="text-sm text-[#F8FAFC]">{feature}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Link
                href="/products#ai-sales-assistant"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm sm:text-base transition-all shadow-lg shadow-[#2563EB]/25"
              >
                Explore AI Sales Assistant
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right: Realistic Product Demonstration Interface */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-[#080B12] border border-[rgba(148,163,184,0.16)] shadow-2xl overflow-hidden">
              {/* Demo Header */}
              <div className="px-5 py-4 bg-[#111827] border-b border-[rgba(148,163,184,0.16)] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#2563EB]/20 border border-[#2563EB]/30 flex items-center justify-center">
                    <Bot className="w-5 h-5 text-[#60A5FA]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#F8FAFC]">
                      XPERNEX AI Sales Assistant
                    </p>
                    <p className="text-xs text-[#94A3B8]">
                      Product Discovery Demonstration
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[#0D1220] border border-[rgba(148,163,184,0.16)] text-[11px] font-medium text-[#94A3B8]">
                  Demo Preview
                </span>
              </div>

              {/* Conversation Body */}
              <div className="p-5 space-y-4">
                {/* Customer Message */}
                <div className="flex justify-end">
                  <div className="bg-[#2563EB] text-white text-sm px-4 py-2.5 rounded-2xl rounded-tr-sm max-w-[80%]">
                    Do you have silver anklets?
                  </div>
                </div>

                {/* AI Response 1 */}
                <div className="flex justify-start">
                  <div className="bg-[#111827] border border-[rgba(148,163,184,0.16)] text-[#F8FAFC] text-sm px-4 py-2.5 rounded-2xl rounded-tl-sm max-w-[85%]">
                    Certainly! I can help you explore our available silver
                    anklets.
                  </div>
                </div>

                {/* AI Response 2 */}
                <div className="flex justify-start">
                  <div className="bg-[#111827] border border-[rgba(148,163,184,0.16)] text-[#F8FAFC] text-sm px-4 py-2.5 rounded-2xl rounded-tl-sm max-w-[85%]">
                    Here are some matching products from our catalogue.
                  </div>
                </div>

                {/* Product Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {demoProducts.map((product) => (
                    <div
                      key={product.sku}
                      className="rounded-xl bg-[#111827] border border-[rgba(148,163,184,0.16)] p-3.5 space-y-2.5"
                    >
                      <div className="h-20 rounded-lg bg-[#0D1220] border border-[rgba(148,163,184,0.12)] flex items-center justify-center">
                        <Tag className="w-6 h-6 text-[#38BDF8]/70" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#F8FAFC]">
                          {product.name}
                        </p>
                        <p className="text-[11px] text-[#94A3B8]">
                          SKU: {product.sku}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-sm font-bold text-[#38BDF8]">
                          {product.price}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-[#2563EB]/15 text-[#60A5FA] border border-[#2563EB]/30">
                          {product.availability}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-[11px] text-[#94A3B8] text-center pt-2 border-t border-[rgba(148,163,184,0.12)]">
                  Note: Simulated interface demonstrating how the assistant
                  queries a connected product catalogue.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

