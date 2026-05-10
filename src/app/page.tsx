
import { ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="bg-black text-white min-h-screen">
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]">
        <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_800px_at_100%_200px,#d5c5ff,transparent)]"></div>
      </div>
      <header className="p-4 flex justify-between items-center">
        <div className="text-2xl font-bold">Brand AI</div>
        <nav className="flex gap-4">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main className="text-center p-16">
        <h1 className="text-7xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-600 text-transparent bg-clip-text">
          Create at the speed of your brand
        </h1>
        <p className="text-xl mb-8 text-gray-300">AI-powered visual content generation and brand automation</p>
        <button className="bg-white text-black py-3 px-6 rounded-lg font-bold flex items-center justify-center mx-auto hover:bg-gray-200 transition-colors">
          Get Started <ArrowRight className="ml-2" />
        </button>
      </main>

      <section id="features" className="p-16">
        <h2 className="text-5xl font-bold text-center mb-12">Everything you need to scale your brand</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-gray-900 border border-purple-800 p-8 rounded-2xl shadow-lg shadow-purple-500/10 transform hover:-translate-y-2 transition-transform">
            <h3 className="text-2xl font-bold mb-4">AI Content Generation</h3>
            <p className="text-gray-400">Generate high-quality visual content in seconds with our advanced AI.</p>
          </div>
          <div className="bg-gray-900 border border-purple-800 p-8 rounded-2xl shadow-lg shadow-purple-500/10 transform hover:-translate-y-2 transition-transform">
            <h3 className="text-2xl font-bold mb-4">Brand Asset Management</h3>
            <p className="text-gray-400">Keep all your brand assets in one place for easy access and consistency.</p>
          </div>
          <div className="bg-gray-900 border border-purple-800 p-8 rounded-2xl shadow-lg shadow-purple-500/10 transform hover:-translate-y-2 transition-transform">
            <h3 className="text-2xl font-bold mb-4">Campaign Builder</h3>
            <p className="text-gray-400">Create and manage marketing campaigns with ease.</p>
          </div>
          <div className="bg-gray-900 border border-purple-800 p-8 rounded-2xl shadow-lg shadow-purple-500/10 transform hover:-translate-y-2 transition-transform">
            <h3 className="text-2xl font-bold mb-4">AI Prompt System</h3>
            <p className="text-gray-400">Craft the perfect prompts to get the exact visuals you need.</p>
          </div>
          <div className="bg-gray-900 border border-purple-800 p-8 rounded-2xl shadow-lg shadow-purple-500/10 transform hover:-translate-y-2 transition-transform">
            <h3 className="text-2xl font-bold mb-4">Collaborative Workspace</h3>
            <p className="text-gray-400">Work with your team in a shared workspace.</p>
          </div>
          <div className="bg-gray-900 border border-purple-800 p-8 rounded-2xl shadow-lg shadow-purple-500/10 transform hover:-translate-y-2 transition-transform">
            <h3 className="text-2xl font-bold mb-4">Analytics Dashboard</h3>
            <p className="text-gray-400">Track your content performance and get valuable insights.</p>
          </div>
        </div>
      </section>

      <section id="pricing" className="p-16">
        <h2 className="text-5xl font-bold text-center mb-12">Pricing that scales with you</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-gray-900 border border-purple-800 p-8 rounded-2xl shadow-lg shadow-purple-500/10">
            <h3 className="text-2xl font-bold mb-4">Starter</h3>
            <p className="text-4xl font-bold mb-4">$49 <span className="text-lg font-normal">/ month</span></p>
            <ul className="text-gray-400 space-y-2">
              <li>1 User</li>
              <li>1 Brand Kit</li>
              <li>100 AI Generations</li>
            </ul>
          </div>
          <div className="bg-purple-800 border border-purple-800 p-8 rounded-2xl shadow-lg shadow-purple-500/20">
            <h3 className="text-2xl font-bold mb-4">Pro</h3>
            <p className="text-4xl font-bold mb-4">$99 <span className="text-lg font-normal">/ month</span></p>
            <ul className="space-y-2">
              <li>5 Users</li>
              <li>5 Brand Kits</li>
              <li>Unlimited AI Generations</li>
            </ul>
          </div>
          <div className="bg-gray-900 border border-purple-800 p-8 rounded-2xl shadow-lg shadow-purple-500/10">
            <h3 className="text-2xl font-bold mb-4">Enterprise</h3>
            <p className="text-4xl font-bold mb-4">Custom</p>
            <ul className="text-gray-400 space-y-2">
              <li>Unlimited Users</li>
              <li>Unlimited Brand Kits</li>
              <li>Dedicated Support</li>
            </ul>
          </div>
        </div>
      </section>

      <footer className="p-8 text-center">
        <p>&copy; 2024 Brand AI. All rights reserved.</p>
      </footer>
    </div>
  );
}
