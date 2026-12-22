"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Database, FileText, ShieldCheck } from "lucide-react";

const nodes = [
  { Icon: FileText, label: "Docs", left: "8%", top: "42%" },
  { Icon: Database, label: "Vector store", left: "38%", top: "12%" },
  { Icon: BrainCircuit, label: "LLM", left: "64%", top: "48%" },
  { Icon: ShieldCheck, label: "Secure", left: "39%", top: "72%" },
];

export function AiVisual() {
  return (
    <div aria-label="A conceptual secure retrieval and generation workflow" className="noise relative mx-auto h-[310px] w-full max-w-[470px] overflow-hidden rounded-3xl border border-white/10 bg-[#0c1322]/80 shadow-soft sm:h-[350px]">
      <div className="absolute inset-x-[15%] top-[44%] h-px -rotate-[22deg] bg-gradient-to-r from-transparent via-signal/50 to-transparent" />
      <div className="absolute inset-x-[23%] top-[46%] h-px rotate-[25deg] bg-gradient-to-r from-transparent via-violet/50 to-transparent" />
      <div className="absolute left-[27%] top-[62%] h-px w-[46%] -rotate-[38deg] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      <motion.div animate={{ opacity: [0, 1, 1, 0], x: [0, 80, 160] }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} className="absolute left-[18%] top-[42%] h-2 w-2 rounded-full bg-signal shadow-[0_0_18px_5px_rgba(121,230,189,.3)]" />
      <motion.div animate={{ opacity: [0, .9, .9, 0], y: [0, 48, 100] }} transition={{ duration: 4, delay: 1.2, repeat: Infinity, ease: "linear" }} className="absolute left-[47%] top-[22%] h-2 w-2 rounded-full bg-violet shadow-[0_0_18px_5px_rgba(169,160,255,.3)]" />
      {nodes.map(({ Icon, label, left, top }, index) => (
        <motion.div key={label} initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 + index * .12 }} className="absolute" style={{ left, top }}>
          <div className="flex w-[88px] flex-col items-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[.06] text-signal shadow-lg backdrop-blur-sm"><Icon size={20} strokeWidth={1.7} /></div>
            <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[.13em] text-mist">{label}</span>
          </div>
        </motion.div>
      ))}
      <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-xl border border-white/[.07] bg-[#111b2d]/80 px-4 py-3 text-xs text-mist backdrop-blur-sm">
        <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-signal" /> retrieval pipeline</span>
        <span className="font-mono text-signal">online</span>
      </div>
    </div>
  );
}
