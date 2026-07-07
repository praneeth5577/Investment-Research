"use client";

import { motion } from "framer-motion";
import { Loader2, CheckCircle2, Circle } from "lucide-react";

interface Step {
  id: string;
  label: string;
  nodeName: string;
}

const STEPS: Step[] = [
  { id: "1", label: "Resolving Company Overview & Profile...", nodeName: "companySearch" },
  { id: "2", label: "Fetching Institutional Financial Data...", nodeName: "financialTool" },
  { id: "3", label: "Scraping & Synthesizing Latest News...", nodeName: "newsTool" },
  { id: "4", label: "Mapping Competitor Landscape...", nodeName: "competitorTool" },
  { id: "5", label: "Aggregating Aggregated Research...", nodeName: "researchAggregator" },
  { id: "6", label: "Generating Thesis & SWOT Matrix...", nodeName: "llmAnalysis" },
  { id: "7", label: "Evaluating Investment Score (out of 100)...", nodeName: "investmentScoring" },
  { id: "8", label: "Assembling Final Investment Report...", nodeName: "finalReport" }
];

interface LoadingStateProps {
  activeNode: string;
  statusMessage: string;
}

export function LoadingState({ activeNode, statusMessage }: LoadingStateProps) {
  // Find index of the active step in the array
  const activeIndex = STEPS.findIndex((s) => s.nodeName === activeNode);
  const resolvedIndex = activeIndex === -1 ? 0 : activeIndex;

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] max-w-xl mx-auto px-4">
      {/* Central orbital glowing loading ring */}
      <div className="relative mb-12">
        <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-xl animate-pulse" />
        <div className="relative flex items-center justify-center w-24 h-24 rounded-full border border-blue-500/20 bg-slate-900/60 backdrop-blur-md">
          <Loader2 className="w-10 h-10 text-blue-400 animate-spin" />
        </div>
      </div>

      <h2 className="text-2xl font-semibold font-display tracking-tight text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 mb-2">
        Analyzing Target Company
      </h2>
      <p className="text-gray-400 text-sm text-center mb-8 h-5 italic">
        {statusMessage || "Running LangGraph workflow nodes..."}
      </p>

      {/* Checklist container */}
      <div className="w-full glass-card p-6 rounded-2xl space-y-4">
        {STEPS.map((step, idx) => {
          const isCompleted = idx < resolvedIndex;
          const isActive = idx === resolvedIndex;

          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className={`flex items-center space-x-4 transition-all duration-300 ${
                isActive ? "text-blue-400 scale-[1.01]" : isCompleted ? "text-emerald-400" : "text-gray-500"
              }`}
            >
              <div className="flex-shrink-0">
                {isCompleted ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-950/20" />
                ) : isActive ? (
                  <Loader2 className="w-5 h-5 animate-spin text-blue-400" />
                ) : (
                  <Circle className="w-5 h-5 text-gray-700" />
                )}
              </div>
              <div className="flex-1 text-sm font-medium tracking-wide">
                {step.label}
              </div>
              {isActive && (
                <span className="text-[10px] uppercase font-mono tracking-widest bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded-full border border-blue-500/20 animate-pulse">
                  Active
                </span>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
