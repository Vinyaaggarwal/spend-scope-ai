'use client';

import { useState, useEffect, useCallback } from 'react';

const TOOLS = ['Cursor', 'GitHub Copilot', 'Claude', 'ChatGPT', 'Anthropic API', 'OpenAI API', 'Gemini', 'Windsurf'];
const USE_CASES = ['Coding', 'Writing', 'Data', 'Research', 'Mixed'];
const TEAM_SIZES = ['1 (Solo)', '2–5', '6–15', '16–50', '50+'];

interface ToolRow {
  id: number;
  tool: string;
  plan: string;
  spend: string;
  seats: string;
}

interface FormData {
  teamSize: string;
  useCase: string;
  tools: ToolRow[];
}

const defaultForm: FormData = {
  teamSize: '',
  useCase: '',
  tools: [{ id: 1, tool: '', plan: '', spend: '', seats: '' }],
};

export default function Home() {
  const [form, setForm] = useState<FormData>(defaultForm);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('spendscope-form');
      if (saved) setForm(JSON.parse(saved));
    } catch { }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('spendscope-form', JSON.stringify(form));
    } catch { }
  }, [form]);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const updateTool = useCallback((id: number, field: keyof ToolRow, value: string) => {
    setForm(f => ({ ...f, tools: f.tools.map(t => t.id === id ? { ...t, [field]: value } : t) }));
  }, []);

  const addTool = () => {
    setForm(f => ({ ...f, tools: [...f.tools, { id: Date.now(), tool: '', plan: '', spend: '', seats: '' }] }));
  };

  const removeTool = (id: number) => {
    setForm(f => ({ ...f, tools: f.tools.filter(t => t.id !== id) }));
  };

  const handleGenerate = () => {
    alert('Audit generation coming next — stay tuned!');
  };

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#080e1a] text-slate-100 font-sans antialiased">
      {/* ───── NAVBAR ───── */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#080e1a]/90 backdrop-blur border-b border-slate-800' : 'bg-transparent'
          }`}
      >
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-lg font-bold tracking-tight text-white">
            SpendScope<span className="text-cyan-400"> AI</span>
          </span>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8 text-sm text-slate-400">
            {[['How it works', 'how'], ['Audit', 'audit'], ['Why it matters', 'problem']].map(([label, id]) => (
              <li key={id}>
                <button onClick={() => scrollTo(id)} className="hover:text-white transition-colors">
                  {label}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollTo('audit')}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold text-sm transition-all duration-200 hover:shadow-[0_0_20px_rgba(34,211,238,0.35)]"
            >
              Start free audit
            </button>
            {/* Hamburger */}
            <button
              className="md:hidden text-slate-400 hover:text-white"
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                {menuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-[#0d1628] border-t border-slate-800 px-6 py-4 flex flex-col gap-4 text-sm text-slate-300">
            {[['How it works', 'how'], ['Audit', 'audit'], ['Why it matters', 'problem']].map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="text-left hover:text-cyan-400 transition-colors">
                {label}
              </button>
            ))}
            <button
              onClick={() => scrollTo('audit')}
              className="mt-1 px-4 py-2 rounded-lg bg-cyan-500 text-slate-900 font-semibold"
            >
              Start free audit
            </button>
          </div>
        )}
      </header>

      {/* ───── HERO ───── */}
      <section className="relative pt-36 pb-28 px-6 overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-cyan-500/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative">
          {/* Left copy */}
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Free AI spend audit — no login required
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white mb-6">
              Find hidden waste in your{' '}
              <span className="text-cyan-400">AI stack.</span>
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed mb-10 max-w-xl">
              Audit your Cursor, ChatGPT, Claude, Copilot, Gemini, and API spend in minutes. See where to downgrade, switch, or save with credits.
            </p>
            <div className="flex flex-wrap gap-4 items-center">
              <button
                onClick={() => scrollTo('audit')}
                className="px-6 py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold text-base transition-all duration-200 hover:shadow-[0_0_24px_rgba(34,211,238,0.4)]"
              >
                Start free audit →
              </button>
              <p className="text-slate-500 text-sm">No login required. Email only after you see value.</p>
            </div>
          </div>

          {/* Right — mock audit card */}
          <div className="relative">
            <div className="rounded-2xl border border-slate-700/60 bg-[#0d1628]/80 backdrop-blur p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Audit preview</span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">Live report</span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                {[
                  { label: 'Monthly savings', value: '$740', accent: 'text-emerald-400' },
                  { label: 'Annual savings', value: '$8,880', accent: 'text-emerald-400' },
                  { label: 'Tools audited', value: '6', accent: 'text-cyan-400' },
                ].map(({ label, value, accent }) => (
                  <div key={label} className="rounded-xl bg-slate-800/50 border border-slate-700/50 p-4">
                    <p className="text-xs text-slate-500 mb-1">{label}</p>
                    <p className={`text-2xl font-bold ${accent}`}>{value}</p>
                  </div>
                ))}
                <div className="rounded-xl bg-slate-800/50 border border-slate-700/50 p-4 col-span-2 sm:col-span-1">
                  <p className="text-xs text-slate-500 mb-1">Top recommendation</p>
                  <p className="text-sm text-white font-medium leading-snug">Switch 2 plans, downgrade 1 seat bundle</p>
                </div>
              </div>

              <div className="space-y-2">
                {[
                  { tool: 'Cursor Pro (10 seats)', flag: 'Downgrade to Hobby', saving: '-$160/mo' },
                  { tool: 'ChatGPT Team', flag: 'Switch to Claude Pro', saving: '-$80/mo' },
                  { tool: 'GitHub Copilot Biz', flag: 'Reduce seats', saving: '-$39/mo' },
                ].map(({ tool, flag, saving }) => (
                  <div key={tool} className="flex items-center justify-between rounded-lg bg-slate-900/60 border border-slate-800 px-3 py-2.5">
                    <div>
                      <p className="text-xs text-white font-medium">{tool}</p>
                      <p className="text-xs text-slate-500">{flag}</p>
                    </div>
                    <span className="text-xs font-semibold text-emerald-400">{saving}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── PROBLEM ───── */}
      <section id="problem" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Startups are overpaying for AI tools — and don&apos;t know it.
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Most teams adopt AI tools ad-hoc, paying retail prices for plans that don&apos;t match their actual usage. The overspend is silent and cumulative.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                icon: '🧩',
                title: 'Tool sprawl',
                desc: 'Teams accumulate 6–10 overlapping AI subscriptions with redundant capabilities they never fully use.',
              },
              {
                icon: '📐',
                title: 'Wrong plan fit',
                desc: 'Enterprise plans purchased for small teams. Features you pay for sit unused while cheaper tiers cover 90% of needs.',
              },
              {
                icon: '🏷️',
                title: 'Retail pricing leakage',
                desc: 'Annual credits, API cost optimizations, and free tier upgrades go unnoticed — leaving real savings on the table.',
              },
            ].map(({ icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-700/50 bg-[#0d1628]/60 p-6 hover:border-cyan-500/30 transition-all duration-300 hover:shadow-[0_0_24px_rgba(34,211,238,0.07)] group"
              >
                <div className="text-3xl mb-4">{icon}</div>
                <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-cyan-300 transition-colors">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── HOW IT WORKS ───── */}
      <section id="how" className="py-24 px-6 bg-[#0a1120]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">How it works</h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              The audit is rule-based and deterministic — not random AI guesses. Every recommendation maps to real pricing data.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 relative">
            {/* Connector line (desktop) */}
            <div className="hidden md:block absolute top-10 left-1/3 right-1/3 h-px bg-gradient-to-r from-cyan-500/20 via-cyan-400/40 to-cyan-500/20" />

            {[
              {
                step: '01',
                title: 'Enter your tools & spend',
                desc: 'Input each AI tool, your current plan, monthly spend, and seat count. Takes under 3 minutes.',
              },
              {
                step: '02',
                title: 'Get a rule-based savings audit',
                desc: 'Our engine compares your input against verified pricing tiers to surface real, actionable savings.',
              },
              {
                step: '03',
                title: 'Capture or share the report',
                desc: 'Get a shareable report URL or download a summary to bring to your team or board.',
              },
            ].map(({ step, title, desc }) => (
              <div key={step} className="relative rounded-2xl border border-slate-700/50 bg-[#0d1628] p-7">
                <span className="text-4xl font-black text-slate-800 select-none">{step}</span>
                <h3 className="text-white font-semibold text-lg mt-3 mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── AUDIT FORM ───── */}
      <section id="audit" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">Run your free audit</h2>
            <p className="text-slate-400">Fill in your stack below. Results are instant and saved locally.</p>
          </div>

          <div className="rounded-2xl border border-slate-700/50 bg-[#0d1628] p-8 shadow-2xl">
            {/* Team size + use case */}
            <div className="grid sm:grid-cols-2 gap-5 mb-8">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">
                  Team size
                </label>
                <select
                  value={form.teamSize}
                  onChange={e => setForm(f => ({ ...f, teamSize: e.target.value }))}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 text-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
                >
                  <option value="">Select size…</option>
                  {TEAM_SIZES.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">
                  Primary use case
                </label>
                <select
                  value={form.useCase}
                  onChange={e => setForm(f => ({ ...f, useCase: e.target.value }))}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 text-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
                >
                  <option value="">Select use case…</option>
                  {USE_CASES.map(u => <option key={u}>{u}</option>)}
                </select>
              </div>
            </div>

            {/* Column headers */}
            <div className="hidden sm:grid grid-cols-[2fr_1.5fr_1fr_1fr_auto] gap-3 mb-2 px-1">
              {['Tool', 'Plan', 'Monthly $', 'Seats', ''].map((h, i) => (
                <span key={i} className="text-xs font-semibold text-slate-500 uppercase tracking-widest">{h}</span>
              ))}
            </div>

            {/* Tool rows */}
            <div className="space-y-3 mb-4">
              {form.tools.map((row, idx) => (
                <div key={row.id} className="grid sm:grid-cols-[2fr_1.5fr_1fr_1fr_auto] gap-3 items-center rounded-xl border border-slate-700/50 bg-slate-900/50 p-3">
                  <div>
                    <span className="sm:hidden text-xs text-slate-500 mb-1 block">Tool</span>
                    <select
                      value={row.tool}
                      onChange={e => updateTool(row.id, 'tool', e.target.value)}
                      className="w-full rounded-lg border border-slate-700 bg-slate-800 text-slate-200 px-3 py-2 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
                    >
                      <option value="">Select tool…</option>
                      {TOOLS.map(t => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <span className="sm:hidden text-xs text-slate-500 mb-1 block">Plan</span>
                    <input
                      type="text"
                      placeholder="e.g. Pro, Team"
                      value={row.plan}
                      onChange={e => updateTool(row.id, 'plan', e.target.value)}
                      className="w-full rounded-lg border border-slate-700 bg-slate-800 text-slate-200 px-3 py-2 text-sm placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
                    />
                  </div>
                  <div>
                    <span className="sm:hidden text-xs text-slate-500 mb-1 block">Monthly $</span>
                    <input
                      type="number"
                      placeholder="0"
                      min="0"
                      value={row.spend}
                      onChange={e => updateTool(row.id, 'spend', e.target.value)}
                      className="w-full rounded-lg border border-slate-700 bg-slate-800 text-slate-200 px-3 py-2 text-sm placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
                    />
                  </div>
                  <div>
                    <span className="sm:hidden text-xs text-slate-500 mb-1 block">Seats</span>
                    <input
                      type="number"
                      placeholder="1"
                      min="1"
                      value={row.seats}
                      onChange={e => updateTool(row.id, 'seats', e.target.value)}
                      className="w-full rounded-lg border border-slate-700 bg-slate-800 text-slate-200 px-3 py-2 text-sm placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
                    />
                  </div>
                  <button
                    onClick={() => removeTool(row.id)}
                    disabled={form.tools.length === 1}
                    aria-label={`Remove tool row ${idx + 1}`}
                    className="text-slate-600 hover:text-rose-400 transition-colors disabled:opacity-30 disabled:cursor-not-allowed mx-auto"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={addTool}
              className="flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors mb-8 group"
            >
              <span className="w-5 h-5 rounded-md bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">+</span>
              Add another tool
            </button>

            <button
              onClick={handleGenerate}
              id="generate-audit-btn"
              className="w-full py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold text-base transition-all duration-200 hover:shadow-[0_0_28px_rgba(34,211,238,0.4)] active:scale-[0.98]"
            >
              Generate audit →
            </button>
            <p className="text-center text-slate-600 text-xs mt-3">Data stays in your browser. Nothing is sent to our servers.</p>
          </div>
        </div>
      </section>

      {/* ───── TRUST BADGES ───── */}
      <section className="py-14 px-6 border-y border-slate-800">
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-4">
          {[
            { icon: '🔒', label: 'No login required' },
            { icon: '📊', label: 'Pricing-source backed' },
            { icon: '🔗', label: 'Shareable report URL' },
            { icon: '🚀', label: 'Built for startup teams' },
          ].map(({ icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-slate-700 bg-slate-900/60 text-slate-300 text-sm font-medium"
            >
              <span>{icon}</span>
              {label}
            </div>
          ))}
        </div>
      </section>

      {/* ───── FINAL CTA ───── */}
      <section className="py-28 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/5 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-5 leading-tight">
            Stop guessing where your<br />AI budget goes.
          </h2>
          <p className="text-slate-400 mb-8 text-lg">
            Get a clear breakdown of waste, savings opportunities, and plan recommendations — in under 3 minutes.
          </p>
          <button
            onClick={() => scrollTo('audit')}
            id="final-cta-btn"
            className="px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold text-lg transition-all duration-200 hover:shadow-[0_0_32px_rgba(34,211,238,0.45)] active:scale-[0.98]"
          >
            Run your free audit →
          </button>
          <p className="mt-4 text-slate-600 text-sm">No account. No credit card. No fluff.</p>
        </div>
      </section>

      {/* ───── FOOTER ───── */}
      <footer className="border-t border-slate-800 py-8 px-6 text-center text-slate-600 text-sm">
        <p>
          <span className="text-white font-semibold">SpendScope AI</span> — Built for founders, engineers, and indie hackers who care about their AI budget.
        </p>
        <p className="mt-1">© {new Date().getFullYear()} SpendScope AI. All rights reserved.</p>
      </footer>
    </div>
  );
}
