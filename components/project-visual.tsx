import { BarChart3, Braces, CloudSun, SearchCheck, ShieldCheck, UsersRound } from "lucide-react";
import { Project } from "@/app/site-config";

export function ProjectVisual({ project }: { project: Project }) {
  if (project.visual === "weather") return (
    <div className="relative h-48 overflow-hidden rounded-2xl border border-white/[.07] bg-gradient-to-br from-[#112343] to-[#0d1625] p-5">
      <CloudSun className="absolute right-5 top-5 text-[#ffd27a]" size={31} strokeWidth={1.5} />
      <p className="text-[10px] font-bold uppercase tracking-[.18em] text-mist">Forecast model</p>
      <div className="mt-5 flex h-20 items-end gap-2">
        {[32, 45, 39, 68, 60, 84, 76, 92].map((height, i) => <div key={i} className="w-full rounded-t-sm bg-gradient-to-t from-violet/40 to-signal/80" style={{ height: `${height}%` }} />)}
      </div>
      <div className="mt-3 flex items-center gap-2 text-xs text-mist"><BarChart3 size={14} /> historical signals → prediction</div>
    </div>
  );
  if (project.visual === "recruiter") return (
    <div className="relative h-48 overflow-hidden rounded-2xl border border-white/[.07] bg-[#101a2d] p-5">
      <p className="text-[10px] font-bold uppercase tracking-[.18em] text-mist">Candidate discovery</p>
      <div className="mt-5 space-y-2.5">
        {["Relevant experience", "Technical signals", "Role alignment"].map((text, i) => <div key={text} className="flex items-center gap-3 rounded-lg border border-white/[.07] bg-white/[.035] px-3 py-2 text-xs text-mist"><span className={`h-2 w-2 rounded-full ${i === 1 ? "bg-violet" : "bg-signal"}`} />{text}<span className="ml-auto text-white/40">{String(i + 1).padStart(2, "0")}</span></div>)}
      </div>
      <UsersRound className="absolute bottom-5 right-5 text-violet/50" size={40} strokeWidth={1.2} />
    </div>
  );
  return (
    <div className="relative h-48 overflow-hidden rounded-2xl border border-white/[.07] bg-gradient-to-br from-[#10211f] via-[#101a2b] to-[#16132a] p-5">
      <div className="flex items-center justify-between"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-mist">Document intelligence</p><ShieldCheck className="text-signal" size={21} /></div>
      <div className="mt-5 flex items-center justify-between gap-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-signal/20 bg-signal/10 text-signal"><Braces size={19} /></div>
        <div className="h-px flex-1 bg-gradient-to-r from-signal/70 to-violet/70" />
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet/20 bg-violet/10 text-violet"><SearchCheck size={19} /></div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-white/[.07] bg-black/10 p-2.5 text-[10px] text-mist">department<br /><span className="text-white">aware access</span></div>
        <div className="rounded-lg border border-white/[.07] bg-black/10 p-2.5 text-[10px] text-mist">semantic<br /><span className="text-white">retrieval</span></div>
      </div>
    </div>
  );
}
