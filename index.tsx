import React, { useState } from 'react';
import { 
  Flame, Server, Shield, Globe, Zap, Cpu, HardDrive, Gamepad2, Gift, Users, 
  Menu, X, ChevronRight, ExternalLink, Box, CheckCircle2, Sun, Moon,
  ChevronDown, FileText, ShieldCheck, HelpCircle
} from 'lucide-react';

// ==========================================
// 1. DATA CONFIGURATION
// ==========================================

const MINE_PLANS = [
  { name: 'Starter', price: '₹20', color: 'bg-green-500', ram: '1 GB', cpu: '1 vCPU', ssd: '10 GB SSD', tag: 'Perfect for beginners', desc: 'Best for testing / small bots' },
  { name: 'Lite', price: '₹49', color: 'bg-blue-500', ram: '2 GB', cpu: '1–2 vCPU', ssd: '15 GB SSD', tag: 'Smooth performance', desc: 'Bot hosting / small servers' },
  { name: 'Pro', price: '₹99', color: 'bg-purple-500', ram: '4 GB', cpu: '2 vCPU', ssd: '30 GB SSD', tag: 'Power boost', desc: 'Minecraft small server / bots' },
  { name: 'Ultra', price: '₹199', color: 'bg-orange-500', ram: '8 GB', cpu: '3–4 vCPU', ssd: '50 GB SSD', tag: 'High performance', desc: 'Gaming servers + heavy bots' },
  { name: 'Beast', price: '₹399', color: 'bg-red-500', ram: '16 GB', cpu: '6 vCPU', ssd: '100 GB SSD', tag: 'Serious power', desc: 'Minecraft network / hosting panel' },
  { name: 'Titan', price: '₹799', color: 'bg-gray-400', ram: '32 GB', cpu: '8+ vCPU', ssd: '200 GB SSD', tag: 'Ultimate power', desc: 'Large-scale hosting / networks' },
];

const WEB_PLANS = [
  { name: 'Static Hosting', price: '₹29', color: 'bg-blue-500', status: 'Available Now', features: ['HTML, CSS, JavaScript', 'Lightning Fast CDN', 'Free SSL Certificate', 'Custom Domain Support'], desc: 'Perfect for portfolios, landing pages, and simple sites.' },
  { name: 'Frontend Apps', price: '₹79', color: 'bg-orange-500', status: 'Pre-Order', features: ['React, Vue, Angular', 'Automated Deployments', 'Free SSL Certificate', 'Custom Domain Support'], desc: 'Optimized for modern single-page web applications.' },
  { name: 'Fullstack Backend', price: '₹149', color: 'bg-red-500', status: 'Pre-Order', features: ['Node.js, Python, Go', 'Database Integration', 'Cron Jobs & Workers', 'Dedicated Resources'], desc: 'Complete power for backend APIs and complex applications.' },
];

const SERVICES = [
  { id: 'minecraft', title: 'Minecraft Hosting', icon: <Gamepad2 size={24} />, status: 'Pre-order', desc: 'High-performance servers for your community.' },
  { id: 'web-hosting', title: 'Web Hosting', icon: <Globe size={24} />, status: 'Available', desc: 'Static pages, React, and modern frontend frameworks available now. (Backend coming soon)' },
  { id: 'bot-hosting', title: 'Bot Hosting', icon: <Cpu size={24} />, status: 'Coming Soon', desc: 'Keep your Discord bots online 24/7 with zero hassle. (Premium)' },
  { id: 'vps', title: 'VPS Hosting', icon: <Server size={24} />, status: 'Coming Soon', desc: 'Dedicated resources for complete control over your projects.' },
  { id: 'domains', title: 'Domains', icon: <Box size={24} />, status: 'Coming Soon', desc: 'Register your custom domain names easily.' },
];

const ADDONS = [
  { name: 'Extra RAM upgrade', icon: <Cpu size={20} className="text-orange-500" /> },
  { name: 'DDoS Protection', icon: <Shield size={20} className="text-orange-500" /> },
  { name: 'Custom Domain', icon: <Globe size={20} className="text-orange-500" /> },
  { name: 'Backup System', icon: <HardDrive size={20} className="text-orange-500" /> },
  { name: 'Premium Support', icon: <Users size={20} className="text-orange-500" /> },
];

const FAQ_DATA = [
  { q: "When will paid plans fully launch?", a: "We are currently in the pre-order phase. Paid panels and automated provisioning will be launching soon. You can pre-order via our Discord." },
  { q: "How do I claim the free Minecraft tier?", a: "Head over to the 'Minecraft Server Free Tier' page to see the invite requirements, then open a ticket in our Discord." },
  { q: "Is Bot and Web Hosting free?", a: "No, Bot and Web hosting run on our premium, high-performance nodes to guarantee 99.2% uptime and are exclusively paid services." },
  { q: "What payment methods do you accept?", a: "Currently, all transactions are handled securely via our Discord ticket system. We accept UPI, Cards, and other major payment methods." },
  { q: "Do you offer DDoS protection?", a: "Yes, all our nodes come with baseline enterprise DDoS protection to keep your services online during attacks." }
];

// ==========================================
// 2. PAGE COMPONENTS (Different code per page)
// ==========================================

// Shared Wrapper for Page Transitions
const PageWrapper = ({ children }) => (
  <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out min-h-[90vh]">
    {children}
  </div>
);

const HomePage = ({ onNavigate }) => (
  <PageWrapper>
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-[90vh] flex items-center justify-center">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/20 dark:bg-orange-600/20 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400 border border-green-300 dark:border-green-500/20 text-sm font-medium mb-8 shadow-sm">
          <Zap size={16} /> 99.2% Guaranteed Uptime
        </div>
        
        <h1 className="text-5xl sm:text-6xl lg:text-8xl font-extrabold tracking-tight mb-8 text-gray-900 dark:text-white leading-tight">
          Blazing Fast Hosting <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-red-500 to-yellow-500">
            Without the Burn.
          </span>
        </h1>
        
        <p className="mt-6 text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-12">
          High-performance Minecraft, modern Web apps, and Bot hosting built for communities of all sizes. Reliable, affordable, and powerful.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button onClick={() => onNavigate('services')} className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white rounded-xl font-bold text-lg transition flex items-center justify-center gap-2 shadow-lg shadow-orange-500/30">
            View Services <ChevronRight size={20} />
          </button>
          <a href="https://dsc.gg/flamecloud" target="_blank" rel="noreferrer" className="px-8 py-4 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-xl font-bold text-lg transition flex items-center justify-center gap-2 shadow-sm">
            Join Discord
          </a>
        </div>
      </div>
    </section>
  </PageWrapper>
);

const ServicesPage = ({ onNavigate }) => (
  <PageWrapper>
    <section className="pt-32 pb-20 bg-gray-50 dark:bg-gray-900 min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-gray-900 dark:text-white">Our Services</h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">Everything you need to get your project online.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => {
            const isClickable = service.id === 'minecraft' || service.id === 'web-hosting';
            return (
              <div 
                key={idx} 
                onClick={() => isClickable ? onNavigate(service.id) : null}
                className={`bg-white dark:bg-gray-950 p-8 rounded-2xl border border-gray-200 dark:border-gray-800 transition shadow-sm group ${isClickable ? 'cursor-pointer hover:shadow-xl hover:border-orange-500/50 dark:hover:border-orange-500/50' : 'cursor-default'}`}
              >
                <div className="w-14 h-14 bg-orange-50 dark:bg-gray-900 rounded-xl flex items-center justify-center text-orange-500 mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white flex items-center justify-between">
                  {service.title}
                  {isClickable && <ChevronRight size={20} className="text-orange-500 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0" />}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-base mb-6 leading-relaxed">{service.desc}</p>
                <div className="inline-block px-4 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                  {service.status}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  </PageWrapper>
);

const WebHostingPage = () => (
  <PageWrapper>
    <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 dark:bg-blue-600/10 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-3xl mb-8 border border-blue-100 dark:border-blue-500/20">
          <Globe size={40} />
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 text-gray-900 dark:text-white">
          Next-Gen <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-500">Web Hosting</span>
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
          Deploy your websites, frontend frameworks, and fullstack applications with global edge performance and bulletproof reliability.
        </p>
        <a href="https://dsc.gg/flamecloud" target="_blank" rel="noreferrer" className="inline-flex px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg transition items-center justify-center shadow-lg">
          Pre-Order via Discord
        </a>
      </div>
    </section>

    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {WEB_PLANS.map((plan, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden hover:border-gray-300 dark:hover:border-gray-600 transition duration-300 flex flex-col shadow-sm hover:shadow-xl">
              <div className={`h-1.5 w-full ${plan.color}`}></div>
              <div className="p-8 flex-1 flex flex-col relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{plan.name}</h3>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${plan.status === 'Available Now' ? 'bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400 border-green-200 dark:border-green-500/20' : 'bg-orange-100 dark:bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-500/20'}`}>
                      {plan.status}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl font-extrabold text-gray-900 dark:text-white">{plan.price}</span>
                    <span className="text-gray-500 text-sm block">/month</span>
                  </div>
                </div>
                
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-8 pb-6 border-b border-gray-100 dark:border-gray-800">
                  {plan.desc}
                </p>

                <div className="space-y-4 mb-8 flex-1">
                  {plan.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                      <CheckCircle2 size={18} className="text-blue-500 shrink-0 mt-0.5" /> 
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto">
                  <a href="https://dsc.gg/flamecloud" target="_blank" rel="noreferrer" className={`w-full block text-center py-3 px-4 text-white font-semibold rounded-lg transition ${plan.status === 'Available Now' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-800 hover:bg-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700'}`}>
                    {plan.status === 'Available Now' ? 'Get Started' : 'Pre-order'}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </PageWrapper>
);

const MinecraftPage = () => (
  <PageWrapper>
    <section className="pt-32 pb-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-orange-100 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-500/20 text-sm font-bold mb-6 uppercase tracking-wider">
            Pre-Order Available Now
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-gray-900 dark:text-white">Minecraft Hosting Plans</h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">Scalable power for any server size. Pick the plan that fits your community.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MINE_PLANS.map((plan, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden hover:-translate-y-2 transition duration-300 flex flex-col shadow-sm hover:shadow-xl">
              <div className={`h-2 w-full ${plan.color}`}></div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{plan.name}</h3>
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{plan.tag}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl font-extrabold text-gray-900 dark:text-white">{plan.price}</span>
                    <span className="text-gray-500 text-sm block">/month</span>
                  </div>
                </div>
                
                <div className="space-y-4 my-6 flex-1 bg-gray-50 dark:bg-gray-950/50 p-6 rounded-xl border border-gray-100 dark:border-gray-800">
                  <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300 font-medium">
                    <HardDrive size={18} className="text-gray-400 dark:text-gray-500" /> {plan.ram} RAM
                  </div>
                  <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300 font-medium">
                    <Cpu size={18} className="text-gray-400 dark:text-gray-500" /> {plan.cpu}
                  </div>
                  <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300 font-medium">
                    <Server size={18} className="text-gray-400 dark:text-gray-500" /> {plan.ssd}
                  </div>
                </div>

                <div className="pt-2 mt-auto">
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 text-center italic">"{plan.desc}"</p>
                  <a href="https://dsc.gg/flamecloud" target="_blank" rel="noreferrer" className="w-full block text-center py-4 px-4 bg-gray-900 hover:bg-gray-800 dark:bg-gray-800 dark:hover:bg-gray-700 text-white font-bold rounded-xl transition shadow-md">
                    Pre-order via Discord
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 max-w-4xl mx-auto bg-white dark:bg-gray-900/50 p-8 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2 justify-center text-gray-900 dark:text-white">
            <Zap className="text-yellow-500" /> Optional Add-ons
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {ADDONS.map((addon, idx) => (
              <div key={idx} className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 shadow-sm">
                {addon.icon} {addon.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </PageWrapper>
);

const RewardsPage = () => (
  <PageWrapper>
    <section className="pt-32 pb-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 border-y border-gray-200 dark:border-gray-800 min-h-[90vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-3xl overflow-hidden shadow-xl dark:shadow-2xl relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full pointer-events-none"></div>
          
          <div className="p-8 md:p-12 relative z-10">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="flex-1 text-center md:text-left">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 rounded-2xl mb-8 shadow-inner">
                  <Gift size={32} />
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-gray-900 dark:text-white">Minecraft Server <br/>Free Tier</h2>
                <p className="text-gray-600 dark:text-gray-400 text-lg mb-8 leading-relaxed">
                  Invite friends to our Discord and unlock powerful free server upgrades for your community!
                </p>
                
                <div className="space-y-4">
                  <div className="bg-gray-50 dark:bg-gray-950 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 flex items-center gap-6 shadow-sm">
                    <div className="text-5xl">🥉</div>
                    <div>
                      <h4 className="font-bold text-xl text-gray-900 dark:text-white mb-1">10 Invites Tier</h4>
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">8 GB RAM • 150% CPU • 12 GB NVMe</p>
                    </div>
                  </div>
                  <div className="bg-yellow-50 dark:bg-gray-950 p-6 rounded-2xl border border-yellow-200 dark:border-yellow-500/20 flex items-center gap-6 relative overflow-hidden shadow-sm">
                    <div className="absolute inset-0 bg-yellow-400/5 dark:bg-yellow-500/5"></div>
                    <div className="text-5xl relative z-10">🥇</div>
                    <div className="relative z-10">
                      <h4 className="font-bold text-xl text-yellow-700 dark:text-yellow-500 mb-1">17 Invites Tier</h4>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">16 GB RAM • 300% CPU • 45 GB NVMe</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex-1 w-full bg-gray-50 dark:bg-gray-950 p-8 md:p-10 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-inner">
                <h3 className="font-bold text-2xl mb-6 flex items-center gap-3 text-gray-900 dark:text-white">
                  <AlertTriangle size={24} className="text-red-500" /> Rules & Notes
                </h3>
                <ul className="space-y-4 text-base font-medium text-gray-700 dark:text-gray-300">
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-orange-500 flex-shrink-0"></div>
                    Must Invite Real Members.
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-orange-500 flex-shrink-0"></div>
                    Must Send DM Screenshot Of Invited people.
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-orange-500 flex-shrink-0"></div>
                    No j2j & j4j allowed.
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-orange-500 flex-shrink-0"></div>
                    Don't mass ping staffs. Must wait after creating ticket.
                  </li>
                </ul>
                
                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800 space-y-3">
                  <p className="text-sm font-bold text-red-600 dark:text-red-400 flex items-center gap-2 bg-red-50 dark:bg-red-500/10 p-3 rounded-lg">
                    <X size={16} /> -1 invite for each useless ping to staffs
                  </p>
                  <p className="text-sm font-bold text-red-600 dark:text-red-400 flex items-center gap-2 bg-red-50 dark:bg-red-500/10 p-3 rounded-lg">
                    <X size={16} /> -1 invite if any alt account is found
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </PageWrapper>
);

const TeamPage = () => (
  <PageWrapper>
    <section className="pt-32 pb-20 min-h-[90vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold mb-4 text-gray-900 dark:text-white">Meet The Founders</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">The minds behind FlameCloud.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <a href="https://blazeverse.vercel.app/" target="_blank" rel="noreferrer" className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 hover:border-orange-500 dark:hover:border-orange-500 transition group flex flex-col items-center text-center shadow-sm hover:shadow-xl">
            <div className="w-32 h-32 mb-6 rounded-full overflow-hidden border-4 border-gray-100 dark:border-gray-800 shadow-inner group-hover:border-orange-500/50 transition">
              <img src="https://placehold.co/150x150/ea580c/ffffff?text=Blazeverse" alt="Blazeverse" className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="text-2xl font-bold group-hover:text-orange-500 text-gray-900 dark:text-white transition mb-1">Blazeverse</h3>
              <p className="text-gray-500 dark:text-gray-400 font-medium">Founder</p>
              <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-gray-50 dark:bg-gray-950 rounded-full text-sm font-semibold text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white border border-gray-200 dark:border-gray-800">
                <ExternalLink size={16} /> Visit Portfolio
              </div>
            </div>
          </a>
          
          <a href="https://wl2sa.bond/" target="_blank" rel="noreferrer" className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 hover:border-blue-500 dark:hover:border-blue-500 transition group flex flex-col items-center text-center shadow-sm hover:shadow-xl">
            <div className="w-32 h-32 mb-6 rounded-full overflow-hidden border-4 border-gray-100 dark:border-gray-800 shadow-inner group-hover:border-blue-500/50 transition">
              <img src="https://placehold.co/150x150/3b82f6/ffffff?text=WL2SA" alt="WL2SA" className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="text-2xl font-bold group-hover:text-blue-500 text-gray-900 dark:text-white transition mb-1">WL2SA</h3>
              <p className="text-gray-500 dark:text-gray-400 font-medium">Co-Founder</p>
              <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-gray-50 dark:bg-gray-950 rounded-full text-sm font-semibold text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white border border-gray-200 dark:border-gray-800">
                <ExternalLink size={16} /> Visit Portfolio
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  </PageWrapper>
);

const InfrastructurePage = () => {
  const infraData = [
    { title: "Free Panel Nodes", status: "Active", img: "https://placehold.co/600x400/1f2937/ffffff?text=Free+Panel+Node", desc: "Our reliable free panel infrastructure serving the community." },
    { title: "Paid Panel Nodes", status: "Coming Soon", img: "https://placehold.co/600x400/ea580c/ffffff?text=Paid+Panel+(Soon)", desc: "Premium dedicated panel nodes for maximum performance." },
    { title: "Free Minecraft Node", status: "Active VPS 1", img: "https://placehold.co/600x400/22c55e/ffffff?text=Free+Minecraft+VPS", desc: "Dedicated high-performance VPS for free Minecraft server hosting." },
    { title: "Premium Bot Node", status: "Active VPS 2", img: "https://placehold.co/600x400/3b82f6/ffffff?text=Premium+Bot+VPS", desc: "Always-online premium infrastructure keeping Discord bots running 24/7." },
    { title: "Premium Web Node", status: "Active VPS 3", img: "https://placehold.co/600x400/a855f7/ffffff?text=Premium+Web+VPS", desc: "Fast and reliable paid hosting for web applications and static sites." },
    { title: "Paid Infrastructure", status: "Coming Soon", img: "https://placehold.co/600x400/10b981/ffffff?text=Paid+Infra+(Soon)", desc: "Enterprise-grade hardware dedicated entirely for our upcoming paid plans." },
  ];

  return (
    <PageWrapper>
      <section className="pt-32 pb-24 relative min-h-[90vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-gray-900 dark:text-white">Our Infrastructure</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">Transparent look into the hardware that powers FlameCloud.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {infraData.map((item, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <div className="relative h-64 w-full bg-gray-100 dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                  <div className="absolute top-4 right-4 bg-gray-900/80 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full border border-gray-700">
                    {item.status}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{item.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 font-medium leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

// --- NEW PAGES --- //

const FAQPage = () => {
  const [openIdx, setOpenIdx] = useState(null);
  
  return (
    <PageWrapper>
      <section className="pt-32 pb-24 relative min-h-[90vh]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 rounded-2xl mb-6 shadow-sm">
              <HelpCircle size={32} />
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-gray-900 dark:text-white">Frequently Asked Questions</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">Got questions? We've got answers.</p>
          </div>

          <div className="space-y-4">
            {FAQ_DATA.map((faq, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <button 
                  onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                >
                  <span className="font-bold text-gray-900 dark:text-white text-lg">{faq.q}</span>
                  <ChevronDown size={20} className={`text-gray-500 transition-transform duration-300 ${openIdx === idx ? 'rotate-180' : ''}`} />
                </button>
                <div className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openIdx === idx ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <p className="text-gray-600 dark:text-gray-400 font-medium leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

const ToSPage = () => (
  <PageWrapper>
    <section className="pt-32 pb-24 relative min-h-[90vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-12 border-b border-gray-200 dark:border-gray-800 pb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 text-sm font-bold mb-6 uppercase tracking-wider">
            <FileText size={16} /> Legal
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-gray-900 dark:text-white">Terms of Service</h2>
          <p className="text-gray-600 dark:text-gray-400 font-medium">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
        
        <div className="space-y-10 text-gray-700 dark:text-gray-300">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">1. Acceptance of Terms</h3>
            <p className="leading-relaxed">By accessing and using FlameCloud's services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by these terms, please do not use our services.</p>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">2. Description of Service</h3>
            <p className="leading-relaxed">FlameCloud provides web hosting, Minecraft server hosting, bot hosting, and virtual private servers (VPS). We reserve the right to modify, suspend, or discontinue any part of the service at any time without prior notice.</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">3. Fair Use & Abuse</h3>
            <p className="leading-relaxed">Resources provided on our platforms are subject to fair use. Any attempts to abuse the system—including but not limited to launching DDoS attacks, crypto-mining, hosting illegal/pirated content, or intentionally bypassing resource limits—will result in immediate termination of your account without notice or refund.</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">4. Refunds and Cancellations</h3>
            <p className="leading-relaxed">All paid services come with a standard 7-day money-back guarantee for initial purchases, unless stated otherwise. Renewals, custom domains, and dedicated VPS products may be exempt from refunds. To request a cancellation or refund, please open a billing ticket on our Discord server.</p>
          </div>
        </div>
      </div>
    </section>
  </PageWrapper>
);

const PrivacyPage = () => (
  <PageWrapper>
    <section className="pt-32 pb-24 relative min-h-[90vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-12 border-b border-gray-200 dark:border-gray-800 pb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20 text-sm font-bold mb-6 uppercase tracking-wider">
            <ShieldCheck size={16} /> Privacy
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-gray-900 dark:text-white">Privacy Policy</h2>
          <p className="text-gray-600 dark:text-gray-400 font-medium">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
        
        <div className="space-y-10 text-gray-700 dark:text-gray-300">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">1. Information We Collect</h3>
            <p className="leading-relaxed">We collect information you provide directly to us when you register for an account, subscribe to our services, or communicate with us via Discord. This may include your Discord ID, email address, usernames, and necessary payment information to process your orders.</p>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">2. How We Use Your Information</h3>
            <p className="leading-relaxed">We use the information we collect to provision and maintain your hosting services, process transactions, send critical technical notices, and respond to your support queries effectively.</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">3. Data Security</h3>
            <p className="leading-relaxed">We implement appropriate technical and organizational security measures to protect your data against unauthorized access, alteration, disclosure, or destruction. We do not store full credit card numbers on our own servers.</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">4. Sharing of Information</h3>
            <p className="leading-relaxed">We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties. This does not include trusted third parties who assist us in operating our website or servicing you (such as payment gateways), so long as those parties agree to keep this information confidential.</p>
          </div>
        </div>
      </div>
    </section>
  </PageWrapper>
);


// ==========================================
// 3. MAIN APP (Navigation & Layout)
// ==========================================

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Handle navigation & smooth scrolling
  const handleNav = (page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`${isDarkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 font-sans selection:bg-orange-500 selection:text-white overflow-x-hidden transition-colors duration-300">
        
        {/* Navigation */}
        <nav className="fixed w-full z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              <button onClick={() => handleNav('home')} className="flex items-center gap-3 group">
                <div className="bg-orange-100 dark:bg-orange-500/10 p-2 rounded-xl group-hover:scale-110 transition-transform">
                  <Flame className="text-orange-500" size={28} />
                </div>
                <span className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-red-600">
                  FlameCloud
                </span>
              </button>

              {/* Quick Actions & Controls */}
              <div className="flex items-center gap-3">
                
                {/* Theme Toggle */}
                <button 
                  onClick={toggleTheme}
                  className="p-2.5 text-gray-600 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-400 bg-gray-100 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 transition shadow-sm"
                  aria-label="Toggle Theme"
                >
                  {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                <div className="hidden sm:flex items-center gap-3 mr-2">
                  <a href="https://free.flamecloud.dpdns.org/" target="_blank" rel="noreferrer" className="px-5 py-2.5 text-sm font-bold bg-white dark:bg-transparent border border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition shadow-sm">
                    Free Panel
                  </a>
                  <a href="https://dsc.gg/flamecloud" target="_blank" rel="noreferrer" className="px-5 py-2.5 text-sm font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition flex items-center gap-2 shadow-md">
                    <Box size={18} /> Discord
                  </a>
                </div>
                
                {/* Mobile Menu Toggle */}
                <button 
                  onClick={() => setIsMenuOpen(!isMenuOpen)} 
                  className="p-2.5 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white bg-gray-100 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 transition shadow-sm"
                  aria-label="Toggle Menu"
                >
                  {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            </div>
          </div>

          {/* Universal Dropdown Menu */}
          {isMenuOpen && (
            <div className="absolute top-20 left-0 w-full max-h-[85vh] overflow-y-auto bg-white/95 dark:bg-gray-900/95 backdrop-blur-2xl border-b border-gray-200 dark:border-gray-800 shadow-2xl transition-colors duration-300">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-2">
                <NavButton page="home" label="Home" current={currentPage} onClick={() => handleNav('home')} />
                <NavButton page="services" label="Our Services" current={currentPage} onClick={() => handleNav('services')} />
                <NavButton page="web-hosting" label="Web Hosting" current={currentPage} onClick={() => handleNav('web-hosting')} />
                <NavButton page="minecraft" label="Minecraft Plans" current={currentPage} onClick={() => handleNav('minecraft')} />
                <NavButton page="rewards" label="Minecraft Server Free Tier" current={currentPage} onClick={() => handleNav('rewards')} />
                <NavButton page="infrastructure" label="Infrastructure" current={currentPage} onClick={() => handleNav('infrastructure')} />
                <NavButton page="faq" label="FAQ" current={currentPage} onClick={() => handleNav('faq')} />
                <NavButton page="team" label="Team" current={currentPage} onClick={() => handleNav('team')} />
                
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:hidden gap-4">
                  <a href="https://dsc.gg/flamecloud" target="_blank" rel="noreferrer" className="w-full text-center px-4 py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-md">Join Discord</a>
                  <a href="https://free.flamecloud.dpdns.org/" target="_blank" rel="noreferrer" className="w-full text-center px-4 py-4 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700 font-bold rounded-xl">Access Free Panel</a>
                </div>
              </div>
            </div>
          )}
        </nav>

        {/* Page Content Rendering */}
        <main className="pt-20">
          {currentPage === 'home' && <HomePage onNavigate={handleNav} />}
          {currentPage === 'services' && <ServicesPage onNavigate={handleNav} />}
          {currentPage === 'web-hosting' && <WebHostingPage />}
          {currentPage === 'minecraft' && <MinecraftPage />}
          {currentPage === 'rewards' && <RewardsPage />}
          {currentPage === 'infrastructure' && <InfrastructurePage />}
          {currentPage === 'faq' && <FAQPage />}
          {currentPage === 'team' && <TeamPage />}
          {currentPage === 'tos' && <ToSPage />}
          {currentPage === 'privacy' && <PrivacyPage />}
        </main>

        {/* Footer */}
        <footer className="bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-900 pt-16 pb-8 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-10">
              <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNav('home')}>
                <div className="bg-orange-100 dark:bg-orange-500/10 p-1.5 rounded-lg">
                  <Flame className="text-orange-500" size={24} />
                </div>
                <span className="text-xl font-extrabold text-gray-900 dark:text-white">FlameCloud</span>
              </div>
              
              <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-sm font-bold">
                <button onClick={() => handleNav('tos')} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition shadow-sm border border-gray-200 dark:border-gray-800">
                  <FileText size={16} /> Terms of Service
                </button>
                <button onClick={() => handleNav('privacy')} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition shadow-sm border border-gray-200 dark:border-gray-800">
                  <ShieldCheck size={16} /> Privacy Policy
                </button>
                <button onClick={() => handleNav('faq')} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition shadow-sm border border-gray-200 dark:border-gray-800">
                  <HelpCircle size={16} /> FAQ
                </button>
                <a href="https://dsc.gg/flamecloud" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 text-indigo-700 dark:text-indigo-400 transition shadow-sm border border-indigo-200 dark:border-indigo-500/20">
                  <Box size={16} /> Discord
                </a>
              </div>
            </div>
            
            <div className="pt-8 border-t border-gray-200 dark:border-gray-900 text-center text-sm font-medium text-gray-500 dark:text-gray-600">
              &copy; {new Date().getFullYear()} FlameCloud Hosting. All rights reserved. <br/>
              <span className="text-gray-400 dark:text-gray-700 text-xs mt-3 inline-block uppercase tracking-widest">"Ignite your servers, not your wallet."</span>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}

// Navigation Button Helper
function NavButton({ page, label, current, onClick }) {
  const isActive = current === page;
  return (
    <button onClick={onClick} className={`text-left px-5 py-4 rounded-2xl transition-all duration-200 ${isActive ? 'bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-500/20' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 border border-transparent'}`}>
      <span className="font-bold text-lg">{label}</span>
    </button>
  );
}

// Icon Helper
function AlertTriangle(props) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width={props.size || 24} height={props.size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
            <path d="M12 9v4" />
            <path d="M12 17h.01" />
        </svg>
    )
}