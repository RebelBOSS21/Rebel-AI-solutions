// index.tsx - Rebel AI Solutions Homepage (TypeScript React)
// Clean, ASCII-only React TSX component ready for a Vite + React + TypeScript project.
// No external image dependencies (inline SVG logo used).

import React, { useState } from "react";
import { motion } from "framer-motion";

const InlineLogo: React.FC<{ className?: string }> = ({ className = "h-10 w-10" }) => (
  <svg
    className={className}
    viewBox="0 0 120 120"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Rebel AI logo"
  >
    <defs>
      <linearGradient id="gradPurple" x1="0%" x2="100%" y1="0%" y2="100%">
        <stop offset="0%" stopColor="#6D28D9" />
        <stop offset="100%" stopColor="#0F172A" />
      </linearGradient>
    </defs>

    <rect width="120" height="120" rx="20" fill="#000" />
    <circle cx="60" cy="48" r="36" fill="url(#gradPurple)" />
    <text
      x="60"
      y="62"
      textAnchor="middle"
      fontSize="46"
      fontWeight="700"
      fill="#fff"
      fontFamily="Arial, Helvetica, sans-serif"
    >
      R
    </text>
  </svg>
);

function MobileMenu(): JSX.Element {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-label="Toggle menu"
        onClick={() => setOpen(!open)}
        className="p-2 rounded-md bg-slate-200"
      >
        Menu
      </button>

      {open && (
        <div className="absolute right-0 mt-2 bg-white shadow-lg rounded-md p-4 flex flex-col gap-2 z-50">
          <a href="#about" className="hover:text-sky-600 transition">About</a>
          <a href="#solutions" className="hover:text-sky-600 transition">Solutions</a>
          <a href="#how" className="hover:text-sky-600 transition">How It Works</a>
          <a href="#benefits" className="hover:text-sky-600 transition">Benefits</a>
          <a href="#contact" className="hover:text-sky-600 transition">Contact</a>
          <a
            href="#book"
            className="inline-block px-4 py-2 rounded-md bg-gradient-to-r from-purple-700 to-black text-white font-medium shadow hover:opacity-90 transition"
          >
            Get Your Free Demo
          </a>
        </div>
      )}
    </div>
  );
}

export default function RebelHomepage(): JSX.Element {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 text-gray-900 antialiased">
      {/* Navbar */}
      <header className="bg-white/70 backdrop-blur-md shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <motion.div
                initial={{ rotate: -10, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="h-10 w-10"
              >
                <InlineLogo className="h-10 w-10" />
              </motion.div>

              <div>
                <a href="#home" className="text-lg font-semibold">Rebel AI Solutions</a>
                <div className="text-xs text-gray-500">AI automation for real estate</div>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-6 text-sm">
              <a href="#about" className="hover:text-sky-600 transition">About</a>
              <a href="#solutions" className="hover:text-sky-600 transition">Solutions</a>
              <a href="#how" className="hover:text-sky-600 transition">How It Works</a>
              <a href="#benefits" className="hover:text-sky-600 transition">Benefits</a>
              <a href="#contact" className="hover:text-sky-600 transition">Contact</a>
              <a href="#book" className="inline-block ml-2 px-4 py-2 rounded-md bg-gradient-to-r from-purple-700 to-black text-white font-medium shadow hover:opacity-90 transition">Get Your Free Demo</a>
            </nav>

            <div className="md:hidden">
              <MobileMenu />
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="text-center py-20 px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Automate your real estate business with AI</h1>
        <p className="text-lg text-gray-600 mb-6">More leads, less admin, faster deals - without expensive software.</p>
        <a href="#book" className="inline-block px-6 py-3 rounded-md bg-gradient-to-r from-purple-700 to-black text-white font-medium shadow hover:opacity-90 transition">Get Your Free Demo</a>
      </section>

      {/* About */}
      <section id="about" className="max-w-5xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold mb-4">About Rebel AI Solutions</h2>
        <p className="text-gray-700 mb-4">Founded in Cape Town, South Africa, Rebel AI Solutions was created to help real estate agents use AI without expensive systems.</p>
        <p className="text-gray-700">We build simple, affordable automation systems designed to help you capture more leads, follow up automatically, and close deals faster.</p>
      </section>

      {/* Solutions */}
      <section id="solutions" className="bg-white py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Our solutions</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          <div className="p-6 shadow rounded bg-slate-50">
            <h3 className="font-semibold mb-2">Lead generation</h3>
            <p className="text-gray-600">Landing pages, forms, and ad campaigns that capture buyer and seller interest.</p>
          </div>
          <div className="p-6 shadow rounded bg-slate-50">
            <h3 className="font-semibold mb-2">Lead nurturing</h3>
            <p className="text-gray-600">Automated email and WhatsApp sequences that keep leads warm.</p>
          </div>
          <div className="p-6 shadow rounded bg-slate-50">
            <h3 className="font-semibold mb-2">Deal closing</h3>
            <p className="text-gray-600">Booking systems, reminders, and digital contracts that speed up closing.</p>
          </div>
          <div className="p-6 shadow rounded bg-slate-50">
            <h3 className="font-semibold mb-2">AI research tool</h3>
            <p className="text-gray-600">Fast property and market insights to help you price and position listings.</p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">How it works</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-xl font-semibold mb-2">Step 1 - Capture leads</h3>
            <p className="text-gray-600">Custom landing pages and chatbots turn traffic into contacts.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2">Step 2 - Automate follow-up</h3>
            <p className="text-gray-600">Email and WhatsApp sequences follow up automatically so nothing slips through.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2">Step 3 - Close faster</h3>
            <p className="text-gray-600">Bookings and e-sign tools remove friction and speed up deals.</p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="bg-white py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Benefits for agents</h2>
        <ul className="max-w-3xl mx-auto space-y-4 text-lg">
          <li><strong>Save time</strong> - Automations handle repetitive admin.</li>
          <li><strong>Save money</strong> - No costly enterprise systems required.</li>
          <li><strong>Win more clients</strong> - Faster follow-up increases conversions.</li>
        </ul>
      </section>

      {/* Call to action */}
      <section id="book" className="py-20 px-6 bg-gradient-to-r from-purple-700 to-black text-center text-white">
        <h2 className="text-3xl font-bold mb-6">Ready to automate your real estate business?</h2>
        <a href="#contact" className="inline-block px-6 py-3 rounded-md bg-white text-black font-medium shadow hover:opacity-90 transition">Get your free demo</a>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-black text-white text-center py-10 px-6">
        <p>Based in Cape Town, South Africa</p>
        <p>Email: <a href="mailto:chayik23@outlook.com" className="underline hover:text-purple-400">chayik23@outlook.com</a></p>
        <p>WhatsApp: <a href="https://wa.me/27720298293" target="_blank" rel="noopener noreferrer" className="underline hover:text-purple-400">072 029 8293</a></p>
        <p className="mt-4">(c) 2025 Rebel AI Solutions. All rights reserved.</p>
      </footer>
    </div>
  );
}
