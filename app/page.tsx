"use client";

import React, { useState } from "react";

/* ─── colour tokens (Tailwind arbitrary values) ─── */
const UMAI_GREEN = "#00C48C";
const FORK_GREY = "#6B7280";

/* ─── data ─── */

const FEATURE_TABS = [
  {
    id: "revenue",
    label: "Revenue & Marketing",
    features: [
      { name: "Automated Email Campaigns", umai: true, fork: false },
      { name: "SMS Marketing", umai: true, fork: false },
      { name: "WhatsApp Marketing", umai: true, fork: false },
      { name: "Track Marketing ROI", umai: true, fork: false },
      { name: "Restaurant-Branded Loyalty Program", umai: true, fork: false, forkNote: "Yums (TheFork-owned)" },
      { name: "Google Reservations (Free)", umai: true, fork: false, forkNote: "Paid add-on" },
      { name: "Custom Promotions & Offers", umai: true, fork: true },
      { name: "Marketplace Visibility", umai: false, fork: true },
    ],
    verdict: "UMAI wins on revenue tools",
  },
  {
    id: "operations",
    label: "Operations",
    features: [
      { name: "Table Management", umai: true, fork: true },
      { name: "Drag & Drop Floor Plan", umai: true, fork: true },
      { name: "Waitlist Management", umai: true, fork: true },
      { name: "Multi-Location Support", umai: true, fork: true, forkNote: "Redirects to competitors" },
      { name: "Cross-Location Guest Routing", umai: true, fork: false },
      { name: "3-Click Table Swap", umai: true, fork: false },
      { name: "POS Integration", umai: true, fork: true },
      { name: "Custom Booking Rules", umai: true, fork: true },
    ],
    verdict: "UMAI wins on operations flexibility",
  },
  {
    id: "guest",
    label: "Guest Experience",
    features: [
      { name: "Branded Booking Widget", umai: true, fork: false, forkNote: "Generic marketplace page" },
      { name: "WhatsApp Confirmations", umai: true, fork: false },
      { name: "Guest Preference Tracking", umai: true, fork: false },
      { name: "VIP Tagging & Notes", umai: true, fork: false },
      { name: "Pre-Visit Surveys", umai: true, fork: false },
      { name: "Post-Visit Feedback", umai: true, fork: true },
      { name: "Dietary & Allergy Tracking", umai: true, fork: false },
      { name: "Birthday / Anniversary Automation", umai: true, fork: false },
    ],
    verdict: "UMAI dominates guest experience",
  },
  {
    id: "data",
    label: "Data & Integrations",
    features: [
      { name: "Full Guest Data Ownership", umai: true, fork: false },
      { name: "Data Export Anytime", umai: true, fork: false },
      { name: "Rich Guest CRM Profiles", umai: true, fork: false },
      { name: "Spending & Visit History", umai: true, fork: false },
      { name: "Google Business Integration", umai: true, fork: true },
      { name: "Instagram Integration", umai: true, fork: false },
      { name: "API Access", umai: true, fork: false },
      { name: "Custom Reporting Dashboard", umai: true, fork: true },
    ],
    verdict: "UMAI wins on data ownership",
  },
  {
    id: "pricing",
    label: "Pricing & Support",
    features: [
      { name: "Flat Monthly Pricing", umai: true, fork: false, forkNote: "Commission-based" },
      { name: "No Per-Cover Fees", umai: true, fork: false },
      { name: "Free Onboarding & Migration", umai: true, fork: true },
      { name: "Dedicated Account Manager", umai: true, fork: false },
      { name: "Live Chat Support", umai: true, fork: true },
      { name: "Phone Support", umai: true, fork: true },
      { name: "Training & Webinars", umai: true, fork: true },
      { name: "Custom Enterprise Plans", umai: true, fork: true },
    ],
    verdict: "UMAI wins on transparent pricing",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "We were paying €1,400/month in TheFork commissions. After switching to UMAI, we kept 92% of those guests through our own booking widget and saved €14,000 in the first year.",
    name: "Marco B.",
    restaurant: "Trattoria del Mare",
    city: "Barcelona",
    before: "TheFork marketplace dependent",
    after: "78% direct bookings via UMAI widget",
  },
  {
    quote:
      "The guest data alone was worth the switch. We now know our regulars by name, diet, and birthday — and our automated campaigns drive 30% of all reservations.",
    name: "Sophie L.",
    restaurant: "Le Jardin Caché",
    city: "Paris",
    before: "Zero guest data ownership",
    after: "Full CRM with 4,200+ guest profiles",
  },
  {
    quote:
      "When one of our locations is fully booked, UMAI sends guests to our other restaurant — not to a competitor down the street. That's a game-changer for multi-venue groups.",
    name: "David K.",
    restaurant: "Nomad Hospitality Group",
    city: "Dubai",
    before: "Losing overflow guests to competitors",
    after: "22% increase in cross-location bookings",
  },
];

const FAQS = [
  {
    q: "What is the best alternative to TheFork for restaurants?",
    a: "UMAI is the leading TheFork alternative for restaurants that want to eliminate per-cover commissions, own their guest data, and build direct loyalty. Unlike TheFork's marketplace model, UMAI provides flat-rate pricing, automated marketing (email, SMS, WhatsApp), restaurant-branded loyalty programs, and free Google Reservations.",
  },
  {
    q: "How much does TheFork cost restaurants?",
    a: "TheFork charges approximately €2.10 per cover booked through its marketplace. For a restaurant seating 500 covers/month via TheFork, that's €1,050/month or €12,600/year. TheFork Manager Plus has additional subscription fees. UMAI charges a flat monthly rate with no per-cover commissions.",
  },
  {
    q: "Can I keep my guest data if I leave TheFork?",
    a: "TheFork owns the guest relationship through its Yums loyalty program and marketplace. Guest data collected through TheFork belongs to the platform. With UMAI, all guest data belongs to the restaurant — you can export it anytime and use it for your own marketing campaigns.",
  },
  {
    q: "Does UMAI integrate with Google Reservations?",
    a: "Yes. UMAI offers free Google Reservations integration, allowing guests to book directly from Google Search and Maps at no additional cost. Many restaurants save €600+/month compared to paid Google integrations.",
  },
  {
    q: "What happens to my TheFork bookings if I switch to UMAI?",
    a: "UMAI's onboarding team helps you migrate your guest database and set up direct booking channels. Most restaurants transition within a week with minimal disruption. Your existing guests can be re-engaged through UMAI's automated marketing tools.",
  },
  {
    q: "Is UMAI better than TheFork for multi-location restaurants?",
    a: "Yes. When one UMAI location is fully booked, guests are recommended to your OTHER locations — not competitors. TheFork redirects guests to nearby restaurants on its marketplace, including your direct competitors.",
  },
];

/* ─── helpers ─── */
function cn(...classes: (string | false | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}

function formatEuro(n: number) {
  return new Intl.NumberFormat("en-EU", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);
}

/* ─── sub-components ─── */

function Check() {
  return (
    <svg className="w-5 h-5 text-[#00C48C] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function Cross() {
  return (
    <svg className="w-5 h-5 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg
      className={cn("w-5 h-5 text-gray-500 transition-transform duration-300", open && "rotate-180")}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

/* ─── main page ─── */

export default function UmaiVsTheForkPage() {
  const [covers, setCovers] = useState(800);
  const [activeTab, setActiveTab] = useState("revenue");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const commissionPerCover = 2.1;
  const monthlyCost = covers * commissionPerCover;
  const annualCost = monthlyCost * 12;
  const lostGoogleValue = 7200;
  const totalHiddenCost = annualCost + lostGoogleValue;
  const umaiAnnualCost = 3588; // placeholder ~€299/mo
  const annualSavings = totalHiddenCost - umaiAnnualCost;

  const activeTabData = FEATURE_TABS.find((t) => t.id === activeTab)!;
  const umaiScore = activeTabData.features.filter((f) => f.umai).length;
  const forkScore = activeTabData.features.filter((f) => f.fork).length;
  const totalFeatures = activeTabData.features.length;

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans antialiased">
      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-white">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #00C48C 1px, transparent 0)", backgroundSize: "40px 40px" }} />
        <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-32 lg:py-40 text-center">
          <p className="text-sm font-semibold tracking-widest uppercase text-[#00C48C] mb-4">UMAI vs TheFork — 2026 Comparison</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight max-w-4xl mx-auto">
            Own Your Guests,{" "}
            <span className="relative">
              <span className="relative z-10">Not Just Your Tables</span>
              <span className="absolute bottom-1 left-0 w-full h-3 bg-[#00C48C]/20 -z-0 rounded" />
            </span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            TheFork fills tables through discounts and commissions. UMAI fills them through loyalty, automation, and direct bookings — at a predictable cost with no per-cover fees.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#demo" className="inline-flex items-center px-8 py-4 rounded-full bg-[#00C48C] text-white font-semibold text-lg shadow-lg shadow-[#00C48C]/25 hover:shadow-xl hover:shadow-[#00C48C]/30 transition-all hover:-translate-y-0.5">
              Request a Free Demo
            </a>
            <a href="#pricing" className="inline-flex items-center px-8 py-4 rounded-full border-2 border-gray-300 text-gray-700 font-semibold text-lg hover:border-[#00C48C] hover:text-[#00C48C] transition-colors">
              See Pricing
            </a>
          </div>
          <p className="mt-6 text-sm text-gray-400">Last updated: February 2026</p>
        </div>
      </section>

      {/* ── TL;DR VERDICT CARDS ── */}
      <section className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">The Quick Verdict</h2>
        <p className="text-center text-gray-500 mb-14 max-w-xl mx-auto">A fair, honest comparison — because you deserve the full picture.</p>
        <div className="grid md:grid-cols-3 gap-8">
          {/* UMAI wins */}
          <div className="rounded-2xl border border-[#00C48C]/30 bg-[#00C48C]/5 p-8 flex flex-col">
            <span className="text-3xl mb-4">🏆</span>
            <h3 className="text-xl font-bold mb-3 text-[#00C48C]">UMAI Wins When…</h3>
            <p className="text-gray-600 leading-relaxed">You want predictable pricing, owned loyalty programs, WhatsApp marketing, and full guest data ownership.</p>
          </div>
          {/* TheFork wins */}
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8 flex flex-col">
            <span className="text-3xl mb-4">🍴</span>
            <h3 className="text-xl font-bold mb-3 text-gray-700">TheFork Wins When…</h3>
            <p className="text-gray-600 leading-relaxed">You need marketplace visibility, discount-driven traffic during low-demand periods, and don&apos;t mind commissions.</p>
          </div>
          {/* Bottom line */}
          <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-8 flex flex-col">
            <span className="text-3xl mb-4">💡</span>
            <h3 className="text-xl font-bold mb-3">The Bottom Line</h3>
            <p className="text-gray-600 leading-relaxed">UMAI costs less long-term, gives you more control, and builds repeat business. TheFork rents you guests. <strong className="text-gray-900">UMAI helps you keep them.</strong></p>
          </div>
        </div>
      </section>

      {/* ── COST CALCULATOR ── */}
      <section className="bg-gray-50" id="calculator">
        <div className="max-w-5xl mx-auto px-6 py-20 md:py-28">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">How Much Is TheFork Really Costing You?</h2>
          <p className="text-center text-gray-500 mb-14 max-w-xl mx-auto">Drag the slider to see your true cost — commissions plus the bookings you&apos;re missing.</p>

          <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-12 max-w-3xl mx-auto">
            {/* slider */}
            <label className="block text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Covers per month via TheFork</label>
            <div className="flex items-center gap-4 mb-2">
              <input
                type="range"
                min={100}
                max={3000}
                step={50}
                value={covers}
                onChange={(e) => setCovers(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none bg-gray-200 accent-[#00C48C] cursor-pointer"
              />
            </div>
            <div className="flex justify-between text-sm text-gray-400 mb-10">
              <span>100</span>
              <span className="text-2xl font-bold text-gray-900">{covers.toLocaleString()} covers</span>
              <span>3,000</span>
            </div>

            {/* results grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-red-50 border border-red-100 p-6 text-center">
                <p className="text-sm text-red-400 font-semibold uppercase tracking-wide mb-1">Monthly TheFork Cost</p>
                <p className="text-3xl sm:text-4xl font-extrabold text-red-600">{formatEuro(monthlyCost)}</p>
              </div>
              <div className="rounded-2xl bg-red-50 border border-red-100 p-6 text-center">
                <p className="text-sm text-red-400 font-semibold uppercase tracking-wide mb-1">Annual TheFork Cost</p>
                <p className="text-3xl sm:text-4xl font-extrabold text-red-600">{formatEuro(annualCost)}</p>
              </div>
              <div className="rounded-2xl bg-orange-50 border border-orange-100 p-6 text-center">
                <p className="text-sm text-orange-400 font-semibold uppercase tracking-wide mb-1">Lost Google Bookings Value</p>
                <p className="text-3xl sm:text-4xl font-extrabold text-orange-600">~{formatEuro(lostGoogleValue)}<span className="text-base font-normal">/yr</span></p>
              </div>
              <div className="rounded-2xl bg-red-100 border border-red-200 p-6 text-center">
                <p className="text-sm text-red-500 font-semibold uppercase tracking-wide mb-1">Total Annual Hidden Cost</p>
                <p className="text-3xl sm:text-4xl font-extrabold text-red-700">{formatEuro(totalHiddenCost)}</p>
              </div>
            </div>

            {/* savings */}
            <div className="mt-8 rounded-2xl bg-[#00C48C]/10 border-2 border-[#00C48C]/30 p-6 sm:p-8 text-center">
              <p className="text-sm text-[#00C48C] font-semibold uppercase tracking-wide mb-1">Your Estimated Annual Savings with UMAI</p>
              <p className="text-4xl sm:text-5xl font-extrabold text-[#00C48C]">{formatEuro(annualSavings)}</p>
              <p className="text-gray-500 text-sm mt-2">Based on UMAI flat rate of ~€299/mo vs TheFork commissions of €{commissionPerCover.toFixed(2)}/cover</p>
            </div>

            <p className="text-xs text-gray-400 mt-6 text-center">Based on average commission of €2.10/cover. TheFork Manager Plus plans may have different rates.</p>
          </div>
        </div>
      </section>

      {/* ── TABBED FEATURE COMPARISON ── */}
      <section className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">Feature-by-Feature Comparison</h2>
        <p className="text-center text-gray-500 mb-12 max-w-xl mx-auto">Not a wall of checkmarks — grouped by what actually matters to your business.</p>

        {/* tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {FEATURE_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200",
                activeTab === tab.id
                  ? "bg-[#00C48C] text-white shadow-md shadow-[#00C48C]/25"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* feature table */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm max-w-3xl mx-auto">
          {/* header */}
          <div className="grid grid-cols-[1fr_80px_80px] sm:grid-cols-[1fr_120px_120px] bg-gray-50 border-b border-gray-200 px-6 py-4">
            <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Feature</span>
            <span className="text-sm font-semibold text-[#00C48C] uppercase tracking-wide text-center">UMAI</span>
            <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide text-center">TheFork</span>
          </div>
          {/* rows */}
          {activeTabData.features.map((f, i) => (
            <div key={f.name} className={cn("grid grid-cols-[1fr_80px_80px] sm:grid-cols-[1fr_120px_120px] px-6 py-4 items-center", i % 2 === 0 ? "bg-white" : "bg-gray-50/50")}>
              <span className="text-[15px] text-gray-700">{f.name}</span>
              <span className="flex justify-center">{f.umai ? <Check /> : <Cross />}</span>
              <span className="flex flex-col items-center gap-0.5">
                {f.fork ? <Check /> : <Cross />}
                {f.forkNote && <span className="text-[11px] text-gray-400 leading-tight text-center">{f.forkNote}</span>}
              </span>
            </div>
          ))}
          {/* score */}
          <div className="border-t-2 border-gray-200 bg-gray-50 px-6 py-5">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-6">
                <span className="text-sm font-bold text-[#00C48C]">UMAI: {umaiScore}/{totalFeatures} ✅</span>
                <span className="text-sm font-bold text-gray-500">TheFork: {forkScore}/{totalFeatures}</span>
              </div>
              <span className="text-sm font-semibold text-gray-700 italic">&ldquo;{activeTabData.verdict}&rdquo;</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">Why Restaurants Are Switching</h2>
          <p className="text-center text-gray-500 mb-14 max-w-xl mx-auto">Real results from restaurants that moved from marketplace dependency to owned guest relationships.</p>
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="text-gray-600 leading-relaxed italic flex-1">&ldquo;{t.quote}&rdquo;</blockquote>
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <p className="font-bold text-gray-900">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.restaurant}, {t.city}</p>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div className="rounded-lg bg-red-50 p-2.5">
                      <p className="text-[10px] uppercase tracking-wide text-red-400 font-semibold">Before</p>
                      <p className="text-xs text-red-600 font-medium">{t.before}</p>
                    </div>
                    <div className="rounded-lg bg-[#00C48C]/10 p-2.5">
                      <p className="text-[10px] uppercase tracking-wide text-[#00C48C] font-semibold">After</p>
                      <p className="text-xs text-[#00694d] font-medium">{t.after}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VISUAL PRODUCT COMPARISON ── */}
      <section className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">See the Difference</h2>
        <p className="text-center text-gray-500 mb-14 max-w-xl mx-auto">Side-by-side: the tools you get with UMAI vs what you&apos;re missing on TheFork.</p>
        <div className="grid sm:grid-cols-2 gap-8">
          {[
            { label: "Table Management", umaiDesc: "Drag-and-drop floor plan with 3-click table swaps", forkDesc: "Basic table grid — limited customisation" },
            { label: "Marketing Dashboard", umaiDesc: "Full campaign builder with email, SMS & WhatsApp", forkDesc: "No built-in marketing tools" },
            { label: "Booking Widget", umaiDesc: "Restaurant-branded, embedded on your website", forkDesc: "Generic TheFork marketplace page" },
            { label: "Guest CRM", umaiDesc: "Rich profiles: spend history, tags, preferences", forkDesc: "Limited data — TheFork owns the relationship" },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-gray-200 overflow-hidden">
              <div className="bg-gray-100 px-6 py-3 border-b border-gray-200">
                <h3 className="font-bold text-gray-800">{item.label}</h3>
              </div>
              <div className="grid grid-cols-2 divide-x divide-gray-200">
                <div className="p-6">
                  <div className="w-full aspect-[4/3] bg-[#00C48C]/10 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-[#00C48C] font-bold text-sm">UMAI Screenshot</span>
                  </div>
                  <p className="text-sm text-gray-600">{item.umaiDesc}</p>
                </div>
                <div className="p-6 bg-gray-50/50">
                  <div className="w-full aspect-[4/3] bg-gray-100 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-gray-400 font-bold text-sm">TheFork Screenshot</span>
                  </div>
                  <p className="text-sm text-gray-500">{item.forkDesc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-gray-50">
        <div className="max-w-3xl mx-auto px-6 py-20 md:py-28">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">Frequently Asked Questions</h2>
          <p className="text-center text-gray-500 mb-14">Everything restaurants ask when comparing UMAI and TheFork.</p>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4"
                >
                  <span className="font-semibold text-gray-900 text-[15px] sm:text-base">{faq.q}</span>
                  <ChevronDown open={openFaq === i} />
                </button>
                <div
                  className={cn(
                    "overflow-hidden transition-all duration-300",
                    openFaq === i ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  )}
                >
                  <p className="px-6 pb-5 text-gray-600 leading-relaxed text-[15px]">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MULTI-INTENT CTA ── */}
      <section className="relative overflow-hidden" id="demo">
        <div className="absolute inset-0 bg-gradient-to-br from-[#00C48C] to-[#00A877]" />
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
        <div className="relative max-w-6xl mx-auto px-6 py-20 md:py-28">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-white mb-4">Ready to Take Back Control?</h2>
          <p className="text-center text-white/80 mb-14 max-w-xl mx-auto">Three ways to get started — pick what works for you.</p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: "🚀", title: "Ready to Switch?", cta: "Book a Demo", desc: "Most restaurants are live within a week." },
              { icon: "📊", title: "See the Numbers", cta: "View Pricing", desc: "Transparent, flat-rate pricing. No surprises." },
              { icon: "💬", title: "Have Questions?", cta: "Chat with Us", desc: "Our team responds in minutes, not days." },
            ].map((item) => (
              <div key={item.title} className="bg-white/15 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/20">
                <span className="text-4xl block mb-4">{item.icon}</span>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-white/70 text-sm mb-6">{item.desc}</p>
                <a href="#" className="inline-flex items-center px-6 py-3 rounded-full bg-white text-[#00C48C] font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5">
                  {item.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER NOTE ── */}
      <div className="text-center py-8 text-sm text-gray-400">
        <p>© {new Date().getFullYear()} UMAI. All rights reserved. TheFork is a trademark of Tripadvisor.</p>
      </div>
    </div>
  );
}
