import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Quote, 
  Languages, 
  FileText, 
  Sparkles, 
  DollarSign, 
  Menu, 
  X,
  ChevronRight,
  ExternalLink,
  AlertCircle,
  PlayCircle
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import Markdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { AdMobService } from './services/admobService';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Initialize Gemini
const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

type ToolType = 'dashboard' | 'quotes' | 'translator' | 'summarizer';

export default function App() {
  const [activeTool, setActiveTool] = useState<ToolType>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isPremium, setIsPremium] = useState(false);

  // Initialize AdMob on mount
  useEffect(() => {
    AdMobService.initialize().then(() => {
      AdMobService.showBanner();
    });
  }, []);

  // Show interstitial when switching tools
  const handleToolSwitch = (tool: ToolType) => {
    if (tool !== activeTool && tool !== 'dashboard') {
      AdMobService.showInterstitial();
    }
    setActiveTool(tool);
    if (window.innerWidth < 768) setIsSidebarOpen(false);
  };

  const handleWatchRewarded = async () => {
    const reward = await AdMobService.showRewarded();
    if (reward) {
      setIsPremium(true);
      alert('Congratulations! You have unlocked Premium features for this session.');
    }
  };

  // Auto-hide sidebar on mobile
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setIsSidebarOpen(false);
      else setIsSidebarOpen(true);
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleAIAction = async (prompt: string) => {
    if (!prompt.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const response = await genAI.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });
      setOutput(response.text || 'No response generated.');
    } catch (error) {
      console.error(error);
      setOutput('Error: Failed to generate content. Please check your API key.');
    } finally {
      setLoading(false);
    }
  };

  const renderTool = () => {
    switch (activeTool) {
      case 'dashboard':
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="relative overflow-hidden rounded-3xl bg-black p-8 text-white md:p-12">
              <div className="relative z-10 max-w-2xl">
                <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
                  Make Money with <span className="text-emerald-400">AI Utility</span>
                </h1>
                <p className="mt-6 text-lg text-zinc-400">
                  Welcome to AdSmart Hub. Use these high-demand tools to attract users and generate ad revenue. 
                  This platform is fully integrated with Google AdMob SDK.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <button 
                    onClick={() => handleToolSwitch('summarizer')}
                    className="flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:bg-zinc-200"
                  >
                    Get Started <ChevronRight size={18} />
                  </button>
                  {!isPremium && (
                    <button 
                      onClick={handleWatchRewarded}
                      className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                    >
                      <PlayCircle size={18} /> Watch Ad for Premium
                    </button>
                  )}
                </div>
              </div>
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl"></div>
              <div className="absolute -bottom-20 right-20 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl"></div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {[
                { title: 'AI Summarizer', icon: FileText, desc: 'Turn long articles into short bullet points.', color: 'text-blue-500', tool: 'summarizer' },
                { title: 'AI Translator', icon: Languages, desc: 'Translate text into any language instantly.', color: 'text-purple-500', tool: 'translator' },
                { title: 'Daily Quotes', icon: Quote, desc: 'Generate viral quotes for social media.', color: 'text-orange-500', tool: 'quotes' },
              ].map((item) => (
                <div 
                  key={item.title}
                  onClick={() => handleToolSwitch(item.tool as ToolType)}
                  className="group cursor-pointer rounded-2xl border border-zinc-200 bg-white p-6 transition hover:border-black hover:shadow-xl"
                >
                  <item.icon className={cn("mb-4 h-8 w-8", item.color)} />
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-zinc-500">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* ADMOB BANNER INFO */}
            <div className="flex h-20 items-center justify-center rounded-xl border-2 border-emerald-200 bg-emerald-50 text-emerald-600">
              <div className="text-center">
                <DollarSign className="mx-auto mb-1 h-4 w-4" />
                <p className="text-[10px] font-bold uppercase tracking-widest">AdMob SDK Integrated</p>
                <p className="text-[8px]">Banner Ad Unit: ca-app-pub-2807579557491422/9129287342</p>
              </div>
            </div>

            <div className="rounded-2xl bg-zinc-900 p-6 text-white">
              <h3 className="flex items-center gap-2 text-lg font-bold text-emerald-400">
                <AlertCircle size={20} /> AdMob SDK Live
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                The Google Mobile Ads SDK is now configured with your App ID and Unit IDs.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-zinc-300">
                <li className="flex gap-2 text-emerald-400"><span>✓</span> <span>App ID: ca-app-pub-2807579557491422~2875345541</span></li>
                <li className="flex gap-2"><span>1.</span> <span>Banner: Active at bottom</span></li>
                <li className="flex gap-2"><span>2.</span> <span>Interstitial: Triggers on tool switch</span></li>
                <li className="flex gap-2"><span>3.</span> <span>Rewarded: Unlocks premium features</span></li>
                <li className="flex gap-2"><span>4.</span> <span>Native/App Open: Configured in SDK</span></li>
              </ul>
            </div>
          </div>
        );

      case 'summarizer':
        return (
          <div className="max-w-4xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-100 p-2 text-blue-600">
                <FileText size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold">AI Summarizer</h2>
                <p className="text-zinc-500">Paste long text to get a concise summary.</p>
              </div>
            </div>
            <textarea 
              className="h-48 w-full rounded-2xl border border-zinc-200 p-4 focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
              placeholder="Paste your long article or text here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button 
              disabled={loading}
              onClick={() => handleAIAction(`Summarize the following text in clear bullet points:\n\n${input}`)}
              className="w-full rounded-xl bg-black py-4 font-bold text-white transition hover:bg-zinc-800 disabled:opacity-50"
            >
              {loading ? 'Summarizing...' : 'Generate Summary'}
            </button>
            {output && (
              <div className="rounded-2xl bg-zinc-50 p-6 prose prose-zinc max-w-none">
                <Markdown>{output}</Markdown>
              </div>
            )}
          </div>
        );

      case 'translator':
        return (
          <div className="max-w-4xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-purple-100 p-2 text-purple-600">
                <Languages size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold">AI Translator</h2>
                <p className="text-zinc-500">Translate text between any languages.</p>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <textarea 
                className="h-48 rounded-2xl border border-zinc-200 p-4 focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                placeholder="Enter text to translate..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <div className="h-48 rounded-2xl bg-zinc-50 p-4 overflow-auto">
                {loading ? <div className="animate-pulse text-zinc-400">Translating...</div> : <Markdown>{output || 'Translation will appear here...'}</Markdown>}
              </div>
            </div>
            <button 
              disabled={loading}
              onClick={() => handleAIAction(`Translate the following text to Hindi (or specify language in input):\n\n${input}`)}
              className="w-full rounded-xl bg-black py-4 font-bold text-white transition hover:bg-zinc-800 disabled:opacity-50"
            >
              Translate Now
            </button>
          </div>
        );

      case 'quotes':
        return (
          <div className="max-w-4xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-orange-100 p-2 text-orange-600">
                <Quote size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Viral Quote Generator</h2>
                <p className="text-zinc-500">Generate inspiring quotes for social media.</p>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <button 
                onClick={() => handleAIAction("Generate 5 inspiring quotes about success and hard work.")}
                className="rounded-2xl border border-zinc-200 p-8 text-center transition hover:border-black"
              >
                <Sparkles className="mx-auto mb-2 text-orange-500" />
                <span className="font-bold">Success Quotes</span>
              </button>
              <button 
                onClick={() => handleAIAction("Generate 5 funny and relatable quotes about technology.")}
                className="rounded-2xl border border-zinc-200 p-8 text-center transition hover:border-black"
              >
                <Sparkles className="mx-auto mb-2 text-blue-500" />
                <span className="font-bold">Tech Humor</span>
              </button>
            </div>
            {output && (
              <div className="rounded-2xl bg-black p-8 text-white italic text-xl leading-relaxed">
                <Markdown>{output}</Markdown>
              </div>
            )}
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-zinc-50 font-sans text-zinc-900">
      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 border-r border-zinc-200 bg-white transition-transform duration-300 ease-in-out md:relative md:translate-x-0",
          !isSidebarOpen && "-translate-x-full"
        )}
      >
        <div className="flex h-full flex-col p-6">
          <div className="mb-10 flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white">
              <Sparkles size={20} />
            </div>
            <span className="text-xl font-black tracking-tighter">ADSMART</span>
          </div>

          <nav className="flex-1 space-y-2">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'summarizer', label: 'Summarizer', icon: FileText },
              { id: 'translator', label: 'Translator', icon: Languages },
              { id: 'quotes', label: 'Quotes', icon: Quote },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTool(item.id as ToolType);
                  if (window.innerWidth < 768) setIsSidebarOpen(false);
                }}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition",
                  activeTool === item.id 
                    ? "bg-black text-white" 
                    : "text-zinc-500 hover:bg-zinc-100 hover:text-black"
                )}
              >
                <item.icon size={18} />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-auto rounded-2xl bg-emerald-50 p-4">
            <div className="mb-2 flex items-center gap-2 text-emerald-700">
              <DollarSign size={16} />
              <span className="text-xs font-bold uppercase tracking-wider">AdMob Mobile Tips</span>
            </div>
            <p className="text-xs text-emerald-600/80 leading-relaxed">
              To earn with AdMob, you must convert this web app into an Android/iOS app using Capacitor.
            </p>
            <a 
              href="https://admob.google.com" 
              target="_blank" 
              className="mt-3 flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline"
            >
              AdMob Console <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-zinc-200 bg-white/80 px-6 backdrop-blur-md">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="rounded-lg p-2 hover:bg-zinc-100 md:hidden"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 rounded-full bg-zinc-100 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-zinc-500 md:flex">
              <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
              System Ready
            </div>
          </div>
        </header>

        <div className="p-6 md:p-10">
          {renderTool()}

          {/* FOOTER ADMOB SLOT */}
          <div className="mt-12 flex h-48 items-center justify-center rounded-2xl border-2 border-dashed border-emerald-200 bg-emerald-50 text-emerald-600">
            <div className="text-center">
              <DollarSign className="mx-auto mb-1 opacity-50" />
              <p className="text-xs font-medium uppercase tracking-widest text-emerald-600">AdMob Interstitial / Native Ad Slot</p>
              <p className="text-[10px]">Best for high revenue mobile apps</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
