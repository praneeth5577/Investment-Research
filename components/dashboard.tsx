"use client";

import { motion } from "framer-motion";
import { 
  TrendingUp, 
  AlertTriangle, 
  ShieldCheck, 
  Download, 
  Building2, 
  User, 
  MapPin, 
  Layers, 
  DollarSign, 
  Percent, 
  Scale, 
  Briefcase, 
  ThumbsUp, 
  ThumbsDown,
  Award
} from "lucide-react";
import { InvestmentReport } from "../lib/types";
import dynamic from "next/dynamic";

// Hydration-safe Recharts imports
const ResponsiveContainer = dynamic(
  () => import("recharts").then((mod) => mod.ResponsiveContainer),
  { ssr: false }
);
const RadarChart = dynamic(
  () => import("recharts").then((mod) => mod.RadarChart),
  { ssr: false }
);
const PolarGrid = dynamic(
  () => import("recharts").then((mod) => mod.PolarGrid),
  { ssr: false }
);
const PolarAngleAxis = dynamic(
  () => import("recharts").then((mod) => mod.PolarAngleAxis),
  { ssr: false }
);
const Radar = dynamic(
  () => import("recharts").then((mod) => mod.Radar),
  { ssr: false }
);

interface DashboardProps {
  report: InvestmentReport;
  onReset: () => void;
}

export default function Dashboard({ report, onReset }: DashboardProps) {
  const {
    company,
    financials,
    news,
    competitors,
    swot,
    score,
    recommendation,
    confidence,
    summary,
    strengths,
    weaknesses,
    risks,
    thesis,
    finalVerdict
  } = report;

  // Set up score gauge color variables
  const isInvest = recommendation === "INVEST";
  const scoreColor = 
    score.overall >= 80 ? "text-emerald-400 stroke-emerald-400" : 
    score.overall >= 65 ? "text-amber-400 stroke-amber-400" : 
    "text-rose-400 stroke-rose-400";
    
  const scoreBgColor = 
    score.overall >= 80 ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : 
    score.overall >= 65 ? "bg-amber-500/10 text-amber-400 border-amber-500/20" : 
    "bg-rose-500/10 text-rose-400 border-rose-500/20";

  // Score breakdown normalization for radar chart representation (out of 100%)
  const radarData = [
    { subject: "Financial Health", value: Math.round((score.financialHealth / 30) * 100) },
    { subject: "Growth Metrics", value: Math.round((score.growth / 20) * 100) },
    { subject: "Leadership Quality", value: Math.round((score.leadership / 10) * 100) },
    { subject: "Competitive Edge", value: Math.round((score.competitiveAdvantage / 15) * 100) },
    { subject: "Risk Management", value: Math.round((score.risk / 15) * 100) },
    { subject: "News Sentiment", value: Math.round((score.newsSentiment / 10) * 100) },
  ];

  // Helper to handle report downloads as markdown file
  const handleDownload = () => {
    const markdownContent = `
# Investment Research Report: ${company.name} (${company.ticker})
Date: ${new Date().toLocaleDateString()}
Recommendation: ${recommendation} | Confidence: ${confidence}%
Overall Rating Score: ${score.overall}/100

## Company Overview
- CEO: ${company.ceo}
- Industry: ${company.industry}
- HQ: ${company.hq}
- Description: ${company.description}

## Key Financials
- Market Cap: ${financials.marketCap}
- Revenue: ${financials.revenue}
- Net Profit: ${financials.netProfit}
- Margin: ${financials.profitMargin}
- Growth: ${financials.revenueGrowth}
- P/E Ratio: ${financials.peRatio}
- EPS: ${financials.eps}
- Cash Flow: ${financials.cashFlow}
- Total Debt: ${financials.debt}

## SWOT Analysis
### Strengths
${swot.strengths.map(s => `- ${s}`).join("\n")}

### Weaknesses
${swot.weaknesses.map(w => `- ${w}`).join("\n")}

### Opportunities
${swot.opportunities.map(o => `- ${o}`).join("\n")}

### Risks
${swot.risks.map(r => `- ${r}`).join("\n")}

## Investment Thesis
${thesis}

## Final Verdict
${finalVerdict}
    `.trim();

    const blob = new Blob([markdownContent], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${company.ticker}_Investment_Report.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl space-y-8">
      {/* Header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-white/5 pb-6 gap-4">
        <div>
          <span className="text-xs uppercase font-mono tracking-widest bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full border border-blue-500/20">
            Institutional Research Node
          </span>
          <h1 className="text-4xl font-semibold font-display tracking-tight mt-3 text-white">
            {company.name} <span className="text-gray-500 font-normal">({company.ticker})</span>
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Dynamic analysis generated on {new Date().toLocaleDateString()}
          </p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handleDownload}
            className="flex items-center space-x-2 bg-slate-900 border border-white/10 hover:border-blue-500/50 hover:text-blue-400 transition px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Report</span>
          </button>
          <button 
            onClick={onReset}
            className="bg-blue-600 hover:bg-blue-500 text-white transition px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer shadow-lg shadow-blue-500/20"
          >
            Analyze Another Company
          </button>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: RECOMMENDATION & SCORE & SWOT (5 Cols) */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Card 1: Recommendation & Score */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className={`glass-card p-6 rounded-3xl relative overflow-hidden ${
              isInvest ? "after:absolute after:inset-0 after:border-2 after:border-emerald-500/20 after:rounded-3xl" : "after:absolute after:inset-0 after:border-2 after:border-rose-500/20 after:rounded-3xl"
            }`}
          >
            <div className={`absolute top-0 right-0 w-32 h-32 blur-3xl rounded-full opacity-20 pointer-events-none ${isInvest ? "bg-emerald-500" : "bg-rose-500"}`} />

            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs uppercase font-mono tracking-wider text-gray-400">Recommendation</span>
                <div className="flex items-baseline space-x-2 mt-1">
                  <span className={`text-4xl font-bold font-display ${isInvest ? "text-emerald-400" : "text-rose-400"}`}>
                    {recommendation}
                  </span>
                  <span className="text-sm text-gray-400">Confidence {confidence}%</span>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${scoreBgColor}`}>
                SCORE {score.overall}/100
              </div>
            </div>

            <p className="text-gray-300 text-sm mt-4 leading-relaxed">
              {summary}
            </p>

            <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/5">
              {/* SVG circular gauge */}
              <div className="flex flex-col items-center justify-center">
                <div className="relative w-28 h-28">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle 
                      cx="55" 
                      cy="55" 
                      r="40" 
                      className="stroke-slate-800" 
                      strokeWidth="8" 
                      fill="transparent"
                      transform="translate(-5, -5)"
                    />
                    <motion.circle 
                      cx="55" 
                      cy="55" 
                      r="40" 
                      className={scoreColor} 
                      strokeWidth="8" 
                      fill="transparent"
                      strokeDasharray={251.2}
                      initial={{ strokeDashoffset: 251.2 }}
                      animate={{ strokeDashoffset: 251.2 - (251.2 * score.overall) / 100 }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      strokeLinecap="round"
                      transform="translate(-5, -5)"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold font-display text-white">{score.overall}</span>
                    <span className="text-[10px] text-gray-500 font-mono tracking-tighter">INDEX</span>
                  </div>
                </div>
                <span className="text-xs text-gray-400 mt-2 font-semibold">Overall Rating</span>
              </div>

              {/* Mini radar chart of breakdown */}
              <div className="h-28 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 8 }} />
                    <Radar 
                      name="Score" 
                      dataKey="value" 
                      stroke="#8b5cf6" 
                      fill="#8b5cf6" 
                      fillOpacity={0.3} 
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Interactive SWOT Quadrants */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="glass-card p-6 rounded-3xl"
          >
            <h3 className="text-lg font-semibold font-display tracking-tight text-white mb-4 flex items-center gap-2">
              <Scale className="w-5 h-5 text-purple-400" />
              SWOT Matrix
            </h3>
            
            <div className="grid grid-cols-2 gap-3">
              {/* Strengths (Green) */}
              <div className="bg-emerald-950/10 border border-emerald-500/10 p-3 rounded-2xl">
                <div className="flex items-center space-x-1.5 mb-2 text-emerald-400">
                  <ThumbsUp className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider font-mono">Strengths</span>
                </div>
                <ul className="space-y-1.5">
                  {swot.strengths.slice(0, 3).map((item, i) => (
                    <li key={i} className="text-xs text-gray-300 leading-snug flex items-start gap-1">
                      <span className="text-emerald-400 font-bold">✔</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Weaknesses (Red) */}
              <div className="bg-rose-950/10 border border-rose-500/10 p-3 rounded-2xl">
                <div className="flex items-center space-x-1.5 mb-2 text-rose-400">
                  <ThumbsDown className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider font-mono">Weaknesses</span>
                </div>
                <ul className="space-y-1.5">
                  {swot.weaknesses.slice(0, 3).map((item, i) => (
                    <li key={i} className="text-xs text-gray-300 leading-snug flex items-start gap-1">
                      <span className="text-rose-400 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Opportunities (Blue) */}
              <div className="bg-blue-950/10 border border-blue-500/10 p-3 rounded-2xl">
                <div className="flex items-center space-x-1.5 mb-2 text-blue-400">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider font-mono">Opportunities</span>
                </div>
                <ul className="space-y-1.5">
                  {swot.opportunities.slice(0, 3).map((item, i) => (
                    <li key={i} className="text-xs text-gray-300 leading-snug flex items-start gap-1">
                      <span className="text-blue-400 font-bold">↗</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Threats/Risks (Yellow) */}
              <div className="bg-amber-950/10 border border-amber-500/10 p-3 rounded-2xl">
                <div className="flex items-center space-x-1.5 mb-2 text-amber-400">
                  <AlertTriangle className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider font-mono">Risks</span>
                </div>
                <ul className="space-y-1.5">
                  {swot.risks.slice(0, 3).map((item, i) => (
                    <li key={i} className="text-xs text-gray-300 leading-snug flex items-start gap-1">
                      <span className="text-amber-400 font-bold">⚠</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: PROFILE & FINANCIALS & COMPETITORS & NEWS (7 Cols) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Card 3: Profile Overview */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="glass-card p-6 rounded-3xl"
          >
            <h3 className="text-lg font-semibold font-display tracking-tight text-white mb-4 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-400" />
              Company profile
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="flex items-center space-x-2.5 p-3 rounded-xl bg-slate-900/50 border border-white/5">
                <User className="w-4 h-4 text-gray-400" />
                <div>
                  <span className="text-[10px] text-gray-500 uppercase font-mono">CEO</span>
                  <div className="text-sm font-semibold text-white">{company.ceo}</div>
                </div>
              </div>
              <div className="flex items-center space-x-2.5 p-3 rounded-xl bg-slate-900/50 border border-white/5">
                <Layers className="w-4 h-4 text-gray-400" />
                <div>
                  <span className="text-[10px] text-gray-500 uppercase font-mono">Industry</span>
                  <div className="text-sm font-semibold text-white truncate max-w-[150px]">{company.industry}</div>
                </div>
              </div>
              <div className="flex items-center space-x-2.5 p-3 rounded-xl bg-slate-900/50 border border-white/5">
                <MapPin className="w-4 h-4 text-gray-400" />
                <div>
                  <span className="text-[10px] text-gray-500 uppercase font-mono">HQ</span>
                  <div className="text-sm font-semibold text-white truncate max-w-[150px]">{company.hq}</div>
                </div>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed bg-slate-950/20 p-4 rounded-2xl border border-white/5">
              {company.description}
            </p>
          </motion.div>

          {/* Card 4: Financial Metrics Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="glass-card p-6 rounded-3xl"
          >
            <h3 className="text-lg font-semibold font-display tracking-tight text-white mb-4 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-blue-400" />
              Key Financial Metrics
            </h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { label: "Market Cap", value: financials.marketCap, icon: Award },
                { label: "Revenue", value: financials.revenue, icon: DollarSign },
                { label: "Net Profit", value: financials.netProfit, icon: DollarSign },
                { label: "Revenue Growth", value: financials.revenueGrowth, icon: TrendingUp },
                { label: "PE Ratio", value: financials.peRatio, icon: Percent },
                { label: "EPS", value: financials.eps, icon: Percent },
                { label: "Profit Margin", value: financials.profitMargin, icon: Percent },
                { label: "Operating Cash Flow", value: financials.cashFlow, icon: DollarSign },
                { label: "Total Debt", value: financials.debt, icon: Scale },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="p-3 rounded-2xl bg-slate-900/60 border border-white/5 flex flex-col justify-between h-20">
                    <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide">{item.label}</span>
                    <div className="flex items-baseline justify-between mt-2">
                      <span className="text-lg font-bold text-white font-display">{item.value}</span>
                      <Icon className="w-3.5 h-3.5 text-gray-600" />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Card 5: Competitor Comparison */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="glass-card p-6 rounded-3xl overflow-hidden"
          >
            <h3 className="text-lg font-semibold font-display tracking-tight text-white mb-4 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-blue-400" />
              Competitor Analysis
            </h3>
            
            <div className="overflow-x-auto scrollbar-none">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-gray-400 font-mono text-[10px] uppercase tracking-wider">
                    <th className="pb-3 pr-2">Company</th>
                    <th className="pb-3 px-2">Market Cap</th>
                    <th className="pb-3 px-2">PE Ratio</th>
                    <th className="pb-3 px-2">YoY Growth</th>
                    <th className="pb-3 pl-2">Key Differentiator</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr className="text-blue-400 font-medium">
                    <td className="py-3 pr-2 font-display">{company.name} ({company.ticker})</td>
                    <td className="py-3 px-2">{financials.marketCap}</td>
                    <td className="py-3 px-2">{financials.peRatio}</td>
                    <td className="py-3 px-2 text-emerald-400">{financials.revenueGrowth}</td>
                    <td className="py-3 pl-2 text-gray-300 text-xs italic">Target Analysis Profile</td>
                  </tr>
                  {competitors.map((comp, idx) => (
                    <tr key={idx} className="text-gray-300">
                      <td className="py-3 pr-2 font-display">{comp.name} <span className="text-gray-500">({comp.ticker})</span></td>
                      <td className="py-3 px-2">{comp.marketCap}</td>
                      <td className="py-3 px-2">{comp.peRatio}</td>
                      <td className={`py-3 px-2 ${comp.revenueGrowth.startsWith("-") ? "text-rose-400" : "text-emerald-400"}`}>
                        {comp.revenueGrowth}
                      </td>
                      <td className="py-3 pl-2 text-xs text-gray-400">{comp.strength}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Card 6: Latest News Timeline */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="glass-card p-6 rounded-3xl"
          >
            <h3 className="text-lg font-semibold font-display tracking-tight text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-400" />
              Latest News & Sentiment
            </h3>
            
            <div className="relative border-l border-white/5 pl-5 ml-2.5 space-y-6">
              {news.map((item, idx) => {
                const sentimentColor = 
                  item.sentiment === "positive" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                  item.sentiment === "negative" ? "bg-rose-500/10 text-rose-400 border-rose-500/20" :
                  "bg-gray-500/10 text-gray-400 border-white/5";

                return (
                  <div key={idx} className="relative">
                    {/* Circle timeline indicator */}
                    <div className={`absolute -left-[30px] top-1 w-3.5 h-3.5 rounded-full border-2 border-slate-950 ${
                      item.sentiment === "positive" ? "bg-emerald-400" :
                      item.sentiment === "negative" ? "bg-rose-400" :
                      "bg-gray-500"
                    }`} />
                    
                    <div className="flex flex-col space-y-1.5">
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] text-gray-500 font-mono">{item.source}</span>
                        <span className={`text-[9px] uppercase font-mono tracking-wider px-2 py-0.5 rounded-full border ${sentimentColor}`}>
                          {item.sentiment}
                        </span>
                      </div>
                      <h4 className="text-sm font-semibold text-white hover:text-blue-400 transition cursor-pointer">
                        {item.headline}
                      </h4>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

      </div>

      {/* FULL WIDTH BOTTOM CARD: DEEP INVESTMENT THESIS */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="glass-card p-8 rounded-3xl space-y-6 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="border-b border-white/5 pb-4">
          <h3 className="text-xl font-semibold font-display tracking-tight text-white flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-purple-400" />
            Deep Investment Thesis
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main paragraphs */}
          <div className="lg:col-span-8 space-y-4 text-gray-300 text-sm leading-relaxed">
            {thesis.split("\n\n").map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {/* Quick takeaway & final verdict */}
          <div className="lg:col-span-4 bg-slate-900/50 border border-white/5 p-6 rounded-2xl flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider font-mono text-purple-400">Final Verdict Summary</span>
              <p className="text-gray-300 text-sm mt-3 leading-relaxed">
                {finalVerdict}
              </p>
            </div>
            
            <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between text-xs text-gray-400 font-mono">
              <span>CONFIDENCE INDEX</span>
              <span className="text-lg font-bold text-white">{confidence}%</span>
            </div>
          </div>
        </div>

        {/* Action summaries checklist */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-white/5 text-sm">
          <div className="space-y-3">
            <div className="text-xs uppercase tracking-wider font-bold font-mono text-emerald-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Primary Moats
            </div>
            <ul className="space-y-2">
              {strengths.map((str, i) => (
                <li key={i} className="text-gray-300 flex items-start gap-2 leading-relaxed">
                  <span className="text-emerald-400 font-bold mt-0.5 flex-shrink-0">✔</span>
                  <span>{str}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="space-y-3">
            <div className="text-xs uppercase tracking-wider font-bold font-mono text-rose-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
              Key Weaknesses
            </div>
            <ul className="space-y-2">
              {weaknesses.map((weak, i) => (
                <li key={i} className="text-gray-300 flex items-start gap-2 leading-relaxed">
                  <span className="text-rose-400 font-bold mt-0.5 flex-shrink-0">•</span>
                  <span>{weak}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-xs uppercase tracking-wider font-bold font-mono text-amber-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              Structural Risks
            </div>
            <ul className="space-y-2">
              {risks.map((risk, i) => (
                <li key={i} className="text-gray-300 flex items-start gap-2 leading-relaxed">
                  <span className="text-amber-400 font-bold mt-0.5 flex-shrink-0">⚠</span>
                  <span>{risk}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
