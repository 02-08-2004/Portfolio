import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Mail, Phone, Download, Award, Briefcase, FolderGit2 } from 'lucide-react';
import * as D from '../data.js';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[120] bg-ink/60 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto grid place-items-center"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Resume of Makka Sowjanya"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-3xl bg-white text-ink shadow-2xl border border-ink/10 overflow-hidden my-4"
          >
            {/* Modal Toolbar */}
            <div className="no-print bg-sand/80 border-b border-ink/10 px-5 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-accent font-semibold">
                  Interactive Resume View
                </p>
                <p className="text-sm font-bold text-ink">{D.PROFILE.fullName}</p>
              </div>
              <div className="flex items-center gap-2">
                {D.PROFILE.resumePdfUrl && (
                  <a
                    href={D.PROFILE.resumePdfUrl}
                    download
                    className="btn bg-accent text-white py-2 px-4 text-xs"
                  >
                    <Download size={14} />
                    Download PDF
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn bg-ink text-white py-2 px-4 text-xs"
                >
                  <Printer size={14} />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="w-9 h-9 rounded-full border border-ink/15 grid place-items-center hover:bg-ink hover:text-white transition"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Resume Sheet Content */}
            <div className="p-6 sm:p-10 space-y-7 text-sm leading-relaxed">
              {/* Header */}
              <div className="border-b border-ink/10 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
                    MAKKA SOWJANYA
                  </h2>
                  <p className="text-accent font-semibold mt-1">{D.PROFILE.headlineRole}</p>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink/75">
                  <a href={`tel:${D.PROFILE.phone.replace(/\s+/g, '')}`} className="inline-flex items-center gap-1.5 hover:text-accent">
                    <Phone size={13} />
                    {D.PROFILE.phone}
                  </a>
                  <a href={`mailto:${D.PROFILE.email}`} className="inline-flex items-center gap-1.5 hover:text-accent">
                    <Mail size={13} />
                    {D.PROFILE.email}
                  </a>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-2">
                  Professional Summary
                </h3>
                <p className="text-ink/80">{D.PROFILE.summary}</p>
              </div>

              {/* Skills */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-2.5">
                  Technical Skills
                </h3>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {D.skills.map((s) => (
                    <div key={s.group} className="rounded-xl bg-cream/70 border border-ink/5 px-3.5 py-2.5">
                      <span className="font-bold text-ink">{s.group}: </span>
                      <span className="text-ink/75">{s.items.join(', ')}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Work Experience */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-3 flex items-center gap-1.5">
                  <Briefcase size={14} /> Work Experience
                </h3>
                <div className="space-y-4">
                  {D.jobs.map((job) => (
                    <div key={job.role} className="rounded-xl border border-ink/10 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-bold text-ink">
                          {job.role} — <span className="text-accent">{job.org}</span>
                        </p>
                        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-cream border border-ink/10">
                          {job.badge}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-ink/60 mt-0.5">{job.projectTitle}</p>
                      <ul className="mt-2 space-y-1 text-xs text-ink/80">
                        {job.pts.map((pt) => (
                          <li key={pt} className="flex gap-2">
                            <span className="text-accent">•</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-3 flex items-center gap-1.5">
                  <FolderGit2 size={14} /> Key Projects
                </h3>
                <div className="space-y-3">
                  {D.projects.slice(0, 3).map((p) => (
                    <div key={p.id} className="rounded-xl border border-ink/10 p-4">
                      <p className="font-bold text-ink">
                        {p.name} — <span className="font-medium text-ink/70">{p.subtitle}</span>
                      </p>
                      <p className="text-xs text-ink/75 mt-1.5">
                        <strong className="text-ink">Problem:</strong> {p.problem}
                      </p>
                      <p className="text-xs text-ink/75 mt-1">
                        <strong className="text-ink">Solution:</strong> {p.solution}
                      </p>
                      <p className="text-[11px] font-mono text-accent mt-2">
                        Tools: {p.tech.join(', ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements & Certifications */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-cream/70 border border-ink/10 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-2 flex items-center gap-1.5">
                    <Award size={14} /> Achievements
                  </h3>
                  {D.achievements.map((a) => (
                    <div key={a.title}>
                      <p className="font-bold text-xs text-ink">{a.title}</p>
                      <p className="text-xs text-ink/75 mt-1">{a.description}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl bg-cream/70 border border-ink/10 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-2">
                    Certifications
                  </h3>
                  <ul className="space-y-1.5 text-xs text-ink/80">
                    {D.certs.map((c) => (
                      <li key={c.title} className="flex gap-2">
                        <span className="text-accent">•</span>
                        <span>
                          <strong className="text-ink">{c.title}</strong> — {c.issuer}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
