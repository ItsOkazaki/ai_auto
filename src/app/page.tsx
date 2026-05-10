"use client";

import { ArrowRight, Zap, FolderOpen, Megaphone, Wand2, Users, BarChart3, Check } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">

      {/* Background — dark grid on black, purple radial glow */}
      <div className="fixed inset-0 -z-10 h-full w-full bg-black bg-[linear-gradient(to_right,#1a1a2e_1px,transparent_1px),linear-gradient(to_bottom,#1a1a2e_1px,transparent_1px)] bg-[size:5rem_5rem]">
        <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(ellipse_900px_600px_at_80%_10%,rgba(139,92,246,0.18),transparent)]" />
        <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(ellipse_600px_400px_at_10%_80%,rgba(236,72,153,0.08),transparent)]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/5 backdrop-blur-md bg-black/40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
          <div className="text-xl font-bold tracking-tight" style={{ fontFamily: "'Syne', sans-serif" }}>
            Brand<span className="text-violet-400">AI</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm text-gray-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </nav>
          <div className="flex gap-3">
            <button className="text-sm text-gray-400 hover:text-white px-4 py-2 transition-colors">
              Log in
            </button>
            <button className="text-sm bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-lg font-medium transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="max-w-7xl mx-auto px-6 pt-28 pb-24 text-center">
        <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-medium px-4 py-1.5 rounded-full mb-8">
          <Zap size={12} />
          Now with AI video generation
        </div>
        <h1 className="text-gradient text-6xl md:text-8xl font-bold leading-tight mb-6 tracking-tight" style={{ fontFamily: "'Syne', sans-serif" }}>
          Create at the speed<br /> of your brand
        </h1>
        <p className="text-lg md:text-xl mb-10 text-gray-400 max-w-2xl mx-auto leading-relaxed">
          AI-powered visual content generation and brand automation — from idea to publish in seconds.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button className="bg-violet-600 hover:bg-violet-500 text-white py-3.5 px-8 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-violet-500/25">
            Start for free <ArrowRight size={18} />
          </button>
          <button className="border border-white/10 hover:border-white/25 text-white py-3.5 px-8 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all hover:bg-white/5">
            Watch demo
          </button>
        </div>

        {/* Social proof */}
        <p className="text-gray-500 text-sm mt-10">
          Trusted by <span className="text-gray-300 font-medium">2,400+</span> brand teams worldwide
        </p>
      </main>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Syne', sans-serif" }}>
            Everything you need to scale
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">One platform, all the tools your brand team will ever need.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: Wand2, title: "AI Content Generation", desc: "Generate stunning visuals and copy in seconds. Just describe what you need." },
            { icon: FolderOpen, title: "Brand Asset Management", desc: "A single source of truth for fonts, colors, logos, and templates." },
            { icon: Megaphone, title: "Campaign Builder", desc: "Build multi-channel campaigns end-to-end without leaving the platform." },
            { icon: Zap, title: "AI Prompt System", desc: "Craft perfect prompts with built-in guidance to get exactly the visuals you want." },
            { icon: Users, title: "Collaborative Workspace", desc: "Comment, review, and approve assets as a team — in real time." },
            { icon: BarChart3, title: "Analytics Dashboard", desc: "Track what content performs and double down on what works." },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="card-hover bg-white/[0.03] border border-white/8 rounded-2xl p-7 group"
            >
              <div className="w-10 h-10 rounded-lg bg-violet-500/15 border border-violet-500/20 flex items-center justify-center mb-5 group-hover:bg-violet-500/25 transition-colors">
                <Icon size={18} className="text-violet-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Syne', sans-serif" }}>
            Pricing that grows with you
          </h2>
          <p className="text-gray-400 text-lg">No contracts, no surprises. Cancel anytime.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {/* Starter */}
          <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-8 flex flex-col">
            <div className="mb-6">
              <p className="text-sm text-gray-400 font-medium mb-1">Starter</p>
              <p className="text-4xl font-bold" style={{ fontFamily: "'Syne', sans-serif" }}>$49 <span className="text-lg font-normal text-gray-400">/ mo</span></p>
            </div>
            <ul className="text-gray-400 text-sm space-y-3 mb-8 flex-1">
              {["1 User", "1 Brand Kit", "100 AI Generations", "Basic analytics"].map(f => (
                <li key={f} className="flex items-center gap-2"><Check size={14} className="text-violet-400 shrink-0" />{f}</li>
              ))}
            </ul>
            <button className="w-full border border-white/10 hover:border-violet-500/50 hover:bg-violet-500/5 text-white py-3 rounded-xl text-sm font-medium transition-all">
              Get started
            </button>
          </div>

          {/* Pro — highlighted */}
          <div className="bg-violet-600 border border-violet-500 rounded-2xl p-8 flex flex-col relative shadow-2xl shadow-violet-500/30 scale-[1.03]">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-violet-700 text-xs font-bold px-3 py-1 rounded-full">
              MOST POPULAR
            </div>
            <div className="mb-6">
              <p className="text-sm text-violet-200 font-medium mb-1">Pro</p>
              <p className="text-4xl font-bold" style={{ fontFamily: "'Syne', sans-serif" }}>$99 <span className="text-lg font-normal text-violet-200">/ mo</span></p>
            </div>
            <ul className="text-violet-100 text-sm space-y-3 mb-8 flex-1">
              {["5 Users", "5 Brand Kits", "Unlimited AI Generations", "Advanced analytics", "Priority support"].map(f => (
                <li key={f} className="flex items-center gap-2"><Check size={14} className="text-white shrink-0" />{f}</li>
              ))}
            </ul>
            <button className="w-full bg-white hover:bg-gray-100 text-violet-700 py-3 rounded-xl text-sm font-bold transition-all">
              Get started
            </button>
          </div>

          {/* Enterprise */}
          <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-8 flex flex-col">
            <div className="mb-6">
              <p className="text-sm text-gray-400 font-medium mb-1">Enterprise</p>
              <p className="text-4xl font-bold" style={{ fontFamily: "'Syne', sans-serif" }}>Custom</p>
            </div>
            <ul className="text-gray-400 text-sm space-y-3 mb-8 flex-1">
              {["Unlimited Users", "Unlimited Brand Kits", "Custom AI models", "SLA guarantee", "Dedicated support"].map(f => (
                <li key={f} className="flex items-center gap-2"><Check size={14} className="text-violet-400 shrink-0" />{f}</li>
              ))}
            </ul>
            <button className="w-full border border-white/10 hover:border-violet-500/50 hover:bg-violet-500/5 text-white py-3 rounded-xl text-sm font-medium transition-all">
              Contact us
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-white/5 mt-8">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <div className="font-bold text-white" style={{ fontFamily: "'Syne', sans-serif" }}>
            Brand<span className="text-violet-400">AI</span>
          </div>
          <p>© 2025 Brand AI. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="mailto:hello@brandai.com" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
