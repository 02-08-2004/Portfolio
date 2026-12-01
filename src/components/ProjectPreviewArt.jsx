export default function ProjectPreviewArt({ id }) {
  return (
    <div className="rounded-xl overflow-hidden border border-white/15 bg-[#14121f] p-4 shadow-md text-white">
      {id === 'ai-job-hunter' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[10px] font-mono text-violet-300">
            <span>CRON · DAILY GITHUB ACTIONS</span>
            <span>JSON SCORED</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[10px] font-mono">
            <div className="rounded-lg bg-white/5 border border-white/10 p-2">
              <p className="text-white/50">INGEST</p>
              <p className="font-semibold text-white mt-0.5">Multi-Board</p>
            </div>
            <div className="rounded-lg bg-white/5 border border-white/10 p-2">
              <p className="text-white/50">FILTER</p>
              <p className="font-semibold text-white mt-0.5">Deduplicate</p>
            </div>
            <div className="rounded-lg bg-violet-500/20 border border-violet-400/30 p-2">
              <p className="text-violet-200">GEMINI</p>
              <p className="font-semibold text-white mt-0.5">Match Digest</p>
            </div>
          </div>
          <div className="rounded-lg bg-black/40 border border-white/10 px-2.5 py-1.5 text-[10px] font-mono text-white/70 truncate">
            {`score: 0.92 | role: "GenAI Intern" | digest: sent`}
          </div>
        </div>
      )}

      {id === 'studybuddy-ai' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[10px] font-mono text-violet-300">
            <span>RAG + GOOGLE CLASSROOM</span>
            <span>OAUTH 2.0 · JWT</span>
          </div>
          <div className="rounded-lg bg-white/5 border border-white/10 p-2.5 space-y-1.5">
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-white/60">Retrieved Context</span>
              <span className="px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-200 font-mono">
                PDF + Notes
              </span>
            </div>
            <div className="h-1.5 w-4/5 rounded-full bg-white/15" />
            <div className="h-1.5 w-3/5 rounded-full bg-white/10" />
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-[10px] font-mono text-center">
            <span className="rounded-md bg-white/5 py-1 border border-white/10">Q&amp;A</span>
            <span className="rounded-md bg-white/5 py-1 border border-white/10">Quizzes</span>
            <span className="rounded-md bg-white/5 py-1 border border-white/10">Flashcards</span>
          </div>
        </div>
      )}

      {id === 'emotion-music' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[10px] font-mono text-violet-300">
            <span>OPENCV · DEEPFACE</span>
            <span>REAL-TIME</span>
          </div>
          <div className="flex items-center gap-3 rounded-lg bg-white/5 border border-white/10 p-2.5">
            <div className="w-10 h-10 rounded-lg border border-violet-400/40 bg-violet-500/15 grid place-items-center font-mono text-[10px] text-violet-200 shrink-0">
              CAM
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-[11px] font-semibold">Mood: Calm / Happy</p>
              <div className="flex items-end gap-1 h-4">
                {[45, 80, 60, 95, 70, 50, 85, 65].map((h, idx) => (
                  <span
                    key={idx}
                    style={{ height: `${h}%` }}
                    className="flex-1 rounded-full bg-violet-400/80"
                  />
                ))}
              </div>
            </div>
          </div>
          <p className="text-[10px] font-mono text-white/60">
            Curated Playlist Auto-Sync · Mood History
          </p>
        </div>
      )}

      {id === 'estate-auction' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[10px] font-mono text-violet-300">
            <span>FIRESTORE LIVE SYNC</span>
            <span>OCR KYC</span>
          </div>
          <div className="rounded-lg bg-white/5 border border-white/10 p-2.5 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-white/50 font-mono">LIVE AUCTION TIMER</p>
              <p className="text-sm font-bold font-mono text-white mt-0.5">00:14:28</p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-rose-400/20 text-rose-200 border border-rose-300/25 text-[10px] font-mono">
              KYC Verified
            </span>
          </div>
          <p className="text-[10px] font-mono text-white/60">
            Role-Based Access · Auto Closing Agreement
          </p>
        </div>
      )}

      {id === 'news-classifier' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[10px] font-mono text-violet-300">
            <span>TF-IDF · LINEARSVC</span>
            <span>4 CATEGORIES</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-[10px] font-mono">
            {[
              ['Sports', '94%'],
              ['Tech', '92%'],
              ['Business', '90%'],
              ['Politics', '89%'],
            ].map(([cat, bar]) => (
              <div key={cat} className="rounded-md bg-white/5 border border-white/10 p-1.5">
                <div className="flex justify-between text-white/80">
                  <span>{cat}</span>
                  <span className="text-violet-300">NLP</span>
                </div>
                <div className="mt-1 h-1 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-violet-400" style={{ width: bar }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
