"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  AlertCircle, 
  ArrowRight,
  Shield
} from "lucide-react";
import { InvestmentReport } from "@/lib/types";
import { LoadingState } from "@/components/loading-state";
import Dashboard from "@/components/dashboard";

const EXAMPLES = [
  { name: "Apple", symbol: "AAPL", desc: "Consumer Tech" },
  { name: "Tesla", symbol: "TSLA", desc: "Automotive / Energy" },
  { name: "Microsoft", symbol: "MSFT", desc: "Enterprise Cloud & AI" },
  { name: "NVIDIA", symbol: "NVDA", desc: "Semiconductors" },
  { name: "Infosys", symbol: "INFY", desc: "IT Consulting" },
  { name: "TCS", symbol: "TCS", desc: "IT Services" }
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeNode, setActiveNode] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState<InvestmentReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  
  // Local API Key states (stored in session storage)
  const [openaiKey, setOpenaiKey] = useState("");
  const [geminiKey, setGeminiKey] = useState("");
  const [preferOpenAI, setPreferOpenAI] = useState(false);

  // Hydrate keys and recent searches from sessionStorage/localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      setOpenaiKey(sessionStorage.getItem("research_openai_key") || "");
      setGeminiKey(sessionStorage.getItem("research_gemini_key") || "");
      setPreferOpenAI(sessionStorage.getItem("research_prefer_openai") === "true");
      
      const stored = localStorage.getItem("research_recent_searches");
      if (stored) {
        setRecentSearches(JSON.parse(stored));
      }
    }
  }, []);


  const addRecentSearch = (company: string) => {
    const nextSearches = [company, ...recentSearches.filter((s) => s.toLowerCase() !== company.toLowerCase())].slice(0, 5);
    setRecentSearches(nextSearches);
    localStorage.setItem("research_recent_searches", JSON.stringify(nextSearches));
  };

  const handleSearch = async (searchQuery: string) => {
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    
    setIsLoading(true);
    setError(null);
    setReport(null);
    setActiveNode("companySearch");
    setStatusMessage("Initializing LangGraph execution context...");
    addRecentSearch(trimmed);

    try {
      const response = await fetch("/api/research", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-openai-key": openaiKey,
          "x-gemini-key": geminiKey,
        },
        body: JSON.stringify({ 
          companyName: trimmed,
          preferOpenAI
        }),
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error || `Request failed with status ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error("No response stream available.");
      }

      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const parts = buffer.split("\n\n");
        // Keep the last partial line in the buffer
        buffer = parts.pop() || "";

        for (const part of parts) {
          if (!part.trim()) continue;

          // Simple SSE parse
          const lines = part.split("\n");
          let event = "";
          let data = "";

          for (const line of lines) {
            if (line.startsWith("event: ")) {
              event = line.replace("event: ", "").trim();
            } else if (line.startsWith("data: ")) {
              data = line.replace("data: ", "").trim();
            }
          }

          if (event === "update" && data) {
            const parsed = JSON.parse(data);
            setActiveNode(parsed.node);
            if (parsed.state?.status) {
              setStatusMessage(parsed.state.status);
            }
          } else if (event === "finish" && data) {
            const parsed = JSON.parse(data);
            if (parsed.report) {
              setReport(parsed.report);
            }
          } else if (event === "error" && data) {
            const parsed = JSON.parse(data);
            throw new Error(parsed.error || "Graph runner error occurred.");
          }
        }
      }
    } catch (err) {
      console.error("Stream parse failed:", err);
      setError((err as Error).message || "An unexpected error occurred during company analysis. Please check your credentials and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setReport(null);
    setError(null);
    setIsLoading(false);
    setActiveNode("");
    setStatusMessage("");
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between">
      
      {/* Dynamic Header */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center border-b border-white/5 relative z-10">
        <div className="flex items-center space-x-2.5 cursor-pointer" onClick={handleReset}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center font-bold text-white shadow-md shadow-blue-500/20 text-sm">
            AI
          </div>
          <span className="font-display font-semibold tracking-tight text-lg text-white">
            Investment <span className="text-gray-400 font-light">Agent</span>
          </span>
        </div>
      </header>

      {/* Main Section */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6 relative z-10 flex items-center justify-center">
        <AnimatePresence mode="wait">
          
          {/* 1. CONFIG PANEL REMOVED */}

          {/* 2. LOADING STATE */}
          {isLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <LoadingState activeNode={activeNode} statusMessage={statusMessage} />
            </motion.div>
          )}

          {/* 3. ERROR STATE */}
          {error && !isLoading && (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md glass-card p-6 rounded-3xl text-center space-y-5"
            >
              <div className="flex justify-center">
                <div className="w-12 h-12 rounded-full bg-rose-500/10 flex items-center justify-center border border-rose-500/20">
                  <AlertCircle className="w-6 h-6 text-rose-400" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold font-display text-white">Research Node Error</h3>
                <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                  {error}
                </p>
              </div>
              <div className="flex justify-center gap-3">
                <button
                  onClick={handleReset}
                  className="bg-slate-900 border border-white/10 hover:border-white/20 transition px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer"
                >
                  Go Back
                </button>
                <button
                  onClick={() => handleSearch(query)}
                  className="bg-blue-600 hover:bg-blue-500 transition text-white px-5 py-2 rounded-xl text-sm font-semibold cursor-pointer shadow-lg shadow-blue-500/20"
                >
                  Retry Analysis
                </button>
              </div>
            </motion.div>
          )}

          {/* 4. DASHBOARD VIEW */}
          {report && !isLoading && !error && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <Dashboard report={report} onReset={handleReset} />
            </motion.div>
          )}

          {/* 5. LANDING / HERO VIEW */}
          {!isLoading && !report && !error && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="w-full max-w-3xl flex flex-col items-center justify-center text-center space-y-10"
            >
              {/* Header Badge */}
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full px-4.5 py-1 text-xs font-mono font-medium text-blue-300">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                <span>Next.js 15 + LangGraph.js Agent Engine</span>
              </div>

              {/* Title & Subtitle */}
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-6xl font-bold font-display tracking-tight text-white leading-tight">
                  AI Investment <br className="sm:hidden" />
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 glow-text">
                    Research Agent
                  </span>
                </h1>
                <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
                  Analyze any company in seconds. Our autonomous agents crawl financials, scan competitor matrices, calculate scores, and generate investment theses.
                </p>
              </div>

              {/* Central Search Bar */}
              <div className="w-full max-w-2xl relative">
                <div className="absolute inset-0 bg-blue-500/10 blur-xl rounded-2xl pointer-events-none" />
                <form 
                  onSubmit={(e) => { e.preventDefault(); handleSearch(query); }}
                  className="relative flex items-center bg-slate-900/60 border border-white/10 rounded-2xl p-2 focus-within:border-blue-500/50 transition-all duration-300"
                >
                  <Search className="w-5 h-5 text-gray-500 ml-3" />
                  <input
                    type="text"
                    placeholder="Enter company name (e.g. NVIDIA, Apple, Infosys...)"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="flex-1 bg-transparent px-3 py-3 text-sm sm:text-base text-white placeholder-gray-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-500 transition text-white px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center space-x-1.5 cursor-pointer shadow-lg shadow-blue-500/25"
                  >
                    <span>Analyze</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Demo Mode / Keys warning if not set */}
              {!(openaiKey || geminiKey) && (
                <div className="inline-flex items-center space-x-2 text-[10px] font-mono text-gray-500 bg-white/5 border border-white/5 px-3 py-1.5 rounded-xl">
                  <Shield className="w-3.5 h-3.5 text-blue-500" />
                  <span>No Keys Configured. Running in high-fidelity Demo Mode.</span>
                </div>
              )}

              {/* Example companies */}
              <div className="space-y-4 w-full">
                <div className="text-[10px] uppercase font-mono tracking-widest text-gray-500">
                  Select Example Target Profile
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {EXAMPLES.map((ex) => (
                    <button
                      key={ex.symbol}
                      onClick={() => {
                        setQuery(ex.name);
                        handleSearch(ex.name);
                      }}
                      className="glass-card p-3 rounded-2xl text-left glass-card-hover group cursor-pointer"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-white group-hover:text-blue-400 transition text-sm">
                          {ex.name}
                        </span>
                        <span className="text-[10px] font-mono text-gray-500 group-hover:text-purple-400 transition">
                          {ex.symbol}
                        </span>
                      </div>
                      <div className="text-[10px] text-gray-400 mt-1 font-mono">
                        {ex.desc}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Recent searches */}
              {recentSearches.length > 0 && (
                <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wide">Recent:</span>
                  {recentSearches.map((term, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setQuery(term);
                        handleSearch(term);
                      }}
                      className="bg-slate-900 border border-white/5 hover:border-blue-500/20 text-gray-400 hover:text-blue-400 transition px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              )}

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="w-full text-center py-6 border-t border-white/5 relative z-10 text-[10px] font-mono text-gray-500 tracking-wider">
        <span>© 2026 AI INVESTMENT AGENT • ALL RIGHTS RESERVED.</span>
      </footer>

    </div>
  );
}
