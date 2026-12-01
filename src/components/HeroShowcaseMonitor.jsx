import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Workflow, Layers, Trophy, CheckCircle2, Terminal } from 'lucide-react';

const TABS = [
  { id: 'pipeline', label: 'AI Pipeline', icon: Workflow },
  { id: 'stack', label: 'Core Stack', icon: Layers },
  { id: 'highlights', label: 'Milestones', icon: Trophy },
];

export default function HeroShowcaseMonitor() {
  const [tab, setTab] = useState('pipeline');

  return (
    <div className="relative">
      <div className="rounded-[2rem] bg-ink p-3 sm:p-3.5 shadow-soft border border-white/10">
        {/* Top Monitor Chrome */}
        <div className="flex items-center justify-between px-3 pt-1 pb-2.5 text-white/70">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-300/85" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-300/85" />
            <span className="w-2.5 h-2.5 rounded-full bg-violet-300/85" />
            <span className="ml-2 font-mono text-[11px] text-white/50 hidden sm:inline">
              sowjanya.studio / console
            </span>
          </div>

          <div className="flex items-center gap-1 bg-white/5 rounded-full p-0.5 border border-white/10">
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = tab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium transition ${
                    active
                      ? 'bg-accent text-white shadow-sm'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  <Icon size={12} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Display Surface */}
        <div className="rounded-2xl bg-[#14121f] border border-white/10 p-5 sm:p-6 min-h-[270px] sm:min-h-[295px] flex flex-col justify-between text-white relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-accent/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-12 w-44 h-44 rounded-full bg-amberwarm/20 blur-3xl"
          />

          <AnimatePresence mode="wait">
            {tab === 'pipeline' && (
              <motion.div
                key="pipeline"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="space-y-4 relative z-10"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-violet-300">
                    <Sparkles size={13} />
                    RAG &amp; Structured JSON Flow
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-200 border border-violet-400/25">
                    ACTIVE
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    ['01 · Ingest', 'Job Boards / Classroom PDFs'],
                    ['02 · Filter & Embed', 'Deduplication & Vector Index'],
                    ['03 · LLM Scoring', 'Gemini / GPT-4o JSON Schema'],
                    ['04 · Deliver', 'Daily Digest · Quizzes · APIs'],
                  ].map(([step, desc]) => (
                    <div
                      key={step}
                      className="rounded-xl bg-white/[0.04] border border-white/10 p-3"
                    >
                      <p className="font-mono text-[11px] text-violet-300 font-semibold">
                        {step}
                      </p>
                      <p className="text-xs text-white/75 mt-1 leading-snug">{desc}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-black/40 border border-white/10 px-3.5 py-2.5 font-mono text-[11px] text-white/75 flex items-center gap-2 overflow-x-auto">
                  <Terminal size={13} className="text-violet-300 shrink-0" />
                  <span className="whitespace-nowrap">
                    {`{ "focus": "GenAI + Full-Stack", "output": "validated_json", "ci": "github_actions" }`}
                  </span>
                </div>
              </motion.div>
            )}

            {tab === 'stack' && (
              <motion.div
                key="stack"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="space-y-3.5 relative z-10"
              >
                <p className="text-[11px] font-mono uppercase tracking-wider text-violet-300">
                  Production Engineering Toolkit
                </p>
                <div className="space-y-2.5">
                  {[
                    ['Gen AI', ['LLMs', 'RAG', 'Prompt Engineering', 'Agentic AI']],
                    ['Backend & Web', ['FastAPI', 'Node.js', 'Spring Boot', 'React.js']],
                    ['Languages & Data', ['Python', 'TypeScript', 'Java', 'PostgreSQL']],
                  ].map(([cat, items]) => (
                    <div
                      key={cat}
                      className="rounded-xl bg-white/[0.04] border border-white/10 p-3"
                    >
                      <p className="text-[10px] font-mono uppercase tracking-widest text-white/50 mb-2">
                        {cat}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {items.map((item) => (
                          <span
                            key={item}
                            className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/10 text-white/90"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {tab === 'highlights' && (
              <motion.div
                key="highlights"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="space-y-3 relative z-10"
              >
                <p className="text-[11px] font-mono uppercase tracking-wider text-violet-300">
                  Verified Experience &amp; Recognition
                </p>
                <div className="space-y-2.5">
                  {[
                    ['Hackathon Runner-Up — Code4Purpose', 'Full-stack medical management system'],
                    ['Web Developer Intern — Adtip Pvt Ltd', 'EstateAuction real-time bidding & OCR KYC'],
                    ['ML Intern — Corizo', 'End-to-end NLP TF-IDF & LinearSVC classifier'],
                    ['E-Cell Club Member (6 Months)', 'End-to-end event ops & external outreach'],
                  ].map(([title, sub]) => (
                    <div
                      key={title}
                      className="flex items-start gap-2.5 rounded-xl bg-white/[0.04] border border-white/10 p-2.5"
                    >
                      <CheckCircle2 size={15} className="text-violet-300 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-white">{title}</p>
                        <p className="text-[11px] text-white/60">{sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Status Strip */}
        <div className="mt-2.5 px-3 pb-0.5 flex items-center justify-between text-[11px] text-white/65 font-mono">
          <span>Makka Sowjanya · Portfolio</span>
          <span className="inline-flex items-center gap-1.5 text-violet-300">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            Ready to build
          </span>
        </div>
      </div>

      {/* Monitor Stand */}
      <div className="mx-auto w-1/3 h-3 bg-ink rounded-b-xl" />
    </div>
  );
}
