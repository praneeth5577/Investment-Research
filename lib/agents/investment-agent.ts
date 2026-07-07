import { StateGraph, Annotation } from "@langchain/langgraph";
import { z } from "zod";
import { 
  AgentState, 
  CompanyOverview, 
  FinancialMetrics, 
  NewsItem, 
  CompetitorComparison, 
  SWOTAnalysis, 
  InvestmentScoreBreakdown, 
  InvestmentReport 
} from "../types";
import { getLLM, LLMOptions } from "./model";
import { fallbackReports, generateGenericReport } from "./fallback-data";

// Define the State Annotation
export const AgentStateAnnotation = Annotation.Root({
  companyName: Annotation<string>(),
  openaiKey: Annotation<string>({
    reducer: (x, y) => y ?? x,
    default: () => ""
  }),
  geminiKey: Annotation<string>({
    reducer: (x, y) => y ?? x,
    default: () => ""
  }),
  preferOpenAI: Annotation<boolean>({
    reducer: (x, y) => y ?? x,
    default: () => false
  }),
  useDemo: Annotation<boolean>({
    reducer: (x, y) => y ?? x,
    default: () => false
  }),
  demoReport: Annotation<InvestmentReport | undefined>({
    reducer: (x, y) => y ?? x
  }),
  
  ticker: Annotation<string>({ reducer: (x, y) => y ?? x }),
  company: Annotation<CompanyOverview>({ reducer: (x, y) => y ?? x }),
  financials: Annotation<FinancialMetrics>({ reducer: (x, y) => y ?? x }),
  news: Annotation<NewsItem[]>({ reducer: (x, y) => y ?? x }),
  competitors: Annotation<CompetitorComparison[]>({ reducer: (x, y) => y ?? x }),
  swot: Annotation<SWOTAnalysis>({ reducer: (x, y) => y ?? x }),
  score: Annotation<InvestmentScoreBreakdown>({ reducer: (x, y) => y ?? x }),
  recommendation: Annotation<'INVEST' | 'PASS'>({ reducer: (x, y) => y ?? x }),
  confidence: Annotation<number>({ reducer: (x, y) => y ?? x }),
  summary: Annotation<string>({ reducer: (x, y) => y ?? x }),
  strengths: Annotation<string[]>({ reducer: (x, y) => y ?? x }),
  weaknesses: Annotation<string[]>({ reducer: (x, y) => y ?? x }),
  risks: Annotation<string[]>({ reducer: (x, y) => y ?? x }),
  thesis: Annotation<string>({ reducer: (x, y) => y ?? x }),
  finalVerdict: Annotation<string>({ reducer: (x, y) => y ?? x }),
  
  report: Annotation<InvestmentReport>({ reducer: (x, y) => y ?? x }),
  status: Annotation<string>({ reducer: (x, y) => y ?? x }),
  error: Annotation<string>({ reducer: (x, y) => y ?? x })
});

// Zod schemas for structured LLM responses
const CompanyOverviewSchema = z.object({
  name: z.string().describe("Full official company name"),
  ticker: z.string().describe("Stock ticker symbol (e.g. AAPL)"),
  ceo: z.string().describe("Current CEO name"),
  industry: z.string().describe("Specific industry sector"),
  hq: z.string().describe("City, State, Country of headquarters"),
  description: z.string().describe("Brief description of business model and core offerings")
});

const FinancialMetricsSchema = z.object({
  revenue: z.string().describe("Annual revenue, formatted with currency e.g. $245.1B"),
  netProfit: z.string().describe("Annual net profit e.g. $88.1B"),
  eps: z.string().describe("Earnings per share e.g. $11.80"),
  marketCap: z.string().describe("Market capitalization e.g. $3.15T"),
  peRatio: z.string().describe("Price to Earnings ratio e.g. 34.5"),
  debt: z.string().describe("Total debt liabilities e.g. $45.0B"),
  cashFlow: z.string().describe("Annual operating cash flow e.g. $110.0B"),
  profitMargin: z.string().describe("Net profit margin percentage e.g. 35.9%"),
  revenueGrowth: z.string().describe("Year-over-year revenue growth rate e.g. 12.0%")
});

const NewsItemSchema = z.object({
  headline: z.string().describe("Recent news headline"),
  source: z.string().describe("News source e.g. Bloomberg, Reuters"),
  sentiment: z.enum(["positive", "neutral", "negative"]).describe("Overall sentiment of the story"),
  summary: z.string().describe("One sentence summary of the news story")
});

const NewsListSchema = z.object({
  articles: z.array(NewsItemSchema).describe("List of 2-3 recent relevant news stories")
});

const CompetitorComparisonSchema = z.object({
  name: z.string().describe("Competitor company name"),
  ticker: z.string().describe("Competitor stock ticker"),
  marketCap: z.string().describe("Competitor market cap"),
  peRatio: z.string().describe("Competitor PE ratio"),
  revenueGrowth: z.string().describe("Competitor revenue growth rate"),
  strength: z.string().describe("Primary competitive advantage or differentiator of competitor")
});

const CompetitorsListSchema = z.object({
  competitors: z.array(CompetitorComparisonSchema).describe("List of 2-3 key competitors in the space")
});

const SWOTAnalysisSchema = z.object({
  strengths: z.array(z.string()).describe("3 key internal strengths"),
  weaknesses: z.array(z.string()).describe("3 key internal weaknesses"),
  opportunities: z.array(z.string()).describe("3 external growth opportunities"),
  risks: z.array(z.string()).describe("3 external threats or risks")
});

const ScoringSchema = z.object({
  financialHealth: z.number().min(0).max(30).describe("Score out of 30 reflecting balance sheet and margins"),
  growth: z.number().min(0).max(20).describe("Score out of 20 reflecting revenue and profit expansion"),
  leadership: z.number().min(0).max(10).describe("Score out of 10 reflecting CEO track record and governance"),
  competitiveAdvantage: z.number().min(0).max(15).describe("Score out of 15 reflecting moats and pricing power"),
  risk: z.number().min(0).max(15).describe("Score out of 15 reflecting downside risk (higher score = lower risk)"),
  newsSentiment: z.number().min(0).max(10).describe("Score out of 10 reflecting recent news momentum")
});

const FinalReportSchema = z.object({
  recommendation: z.enum(["INVEST", "PASS"]).describe("Final investment recommendation"),
  confidence: z.number().min(0).max(100).describe("Confidence level percentage (0-100)"),
  summary: z.string().describe("Short paragraph summarizing the overall investment recommendation"),
  strengths: z.array(z.string()).describe("Detailed list of top 3 investment arguments / strengths"),
  weaknesses: z.array(z.string()).describe("Detailed list of top 2-3 investment counter-arguments / weaknesses"),
  risks: z.array(z.string()).describe("Detailed list of top 2-3 key risks to monitor"),
  thesis: z.string().describe("Comprehensive 2-3 paragraph markdown-formatted investment thesis"),
  finalVerdict: z.string().describe("Final summarizing verdict on capital entry points or timing")
});

// Graph Nodes

// 1. Company Search Node
const companySearchNode = async (state: typeof AgentStateAnnotation.State) => {
  console.log(`[LangGraph] Node: Company Search - Query: "${state.companyName}"`);
  
  if (state.useDemo && state.demoReport) {
    return {
      ticker: state.demoReport.company.ticker,
      company: state.demoReport.company,
      status: "Company Search Complete: Resolved company details."
    };
  }

  try {
    const llm = getLLM({
      openaiKey: state.openaiKey,
      geminiKey: state.geminiKey,
      preferOpenAI: state.preferOpenAI
    });
    
    const structuredLlm = llm.withStructuredOutput(CompanyOverviewSchema);
    const response = await structuredLlm.invoke(
      `Search and resolve details for the company: "${state.companyName}". Find its official ticker, current CEO, headquarters, industry, and a concise business overview.`
    );
    
    return {
      ticker: response.ticker,
      company: response as CompanyOverview,
      status: `Company Search Complete: Resolved ${response.name} (${response.ticker}).`
    };
  } catch (error) {
    console.error("Error in companySearchNode:", error);
    throw new Error(`Company search node failed: ${(error as Error).message}`);
  }
};

// 2. Financial Tool Node
const financialToolNode = async (state: typeof AgentStateAnnotation.State) => {
  console.log(`[LangGraph] Node: Financial Tool - Ticker: "${state.ticker}"`);

  if (state.useDemo && state.demoReport) {
    return {
      financials: state.demoReport.financials,
      status: "Financial Tool: Gathered key financial metrics."
    };
  }

  try {
    const llm = getLLM({
      openaiKey: state.openaiKey,
      geminiKey: state.geminiKey,
      preferOpenAI: state.preferOpenAI
    });
    
    const structuredLlm = llm.withStructuredOutput(FinancialMetricsSchema);
    const response = await structuredLlm.invoke(
      `Retrieve the key financial metrics for ticker: "${state.ticker}" (Company name: ${state.company?.name}). Get approximate current figures for Annual Revenue, Annual Net Profit, EPS, Market Capitalization, PE Ratio, Total Debt, Operating Cash Flow, Net Profit Margin, and YoY Revenue Growth. Support with clean units e.g. B for Billions, T for Trillions.`
    );
    
    return {
      financials: response as FinancialMetrics,
      status: `Financial Tool Complete: Gathered financials for ${state.ticker}.`
    };
  } catch (error) {
    console.error("Error in financialToolNode:", error);
    throw new Error(`Financial node failed: ${(error as Error).message}`);
  }
};

// 3. News Tool Node
const newsToolNode = async (state: typeof AgentStateAnnotation.State) => {
  console.log(`[LangGraph] Node: News Tool - Ticker: "${state.ticker}"`);

  if (state.useDemo && state.demoReport) {
    return {
      news: state.demoReport.news,
      status: "News Tool: Synthesized recent news articles."
    };
  }

  try {
    const llm = getLLM({
      openaiKey: state.openaiKey,
      geminiKey: state.geminiKey,
      preferOpenAI: state.preferOpenAI
    });
    
    const structuredLlm = llm.withStructuredOutput(NewsListSchema);
    const response = await structuredLlm.invoke(
      `Collect 2-3 recent, highly relevant news headlines, sources, and summaries for company: "${state.company?.name}" (Ticker: "${state.ticker}"). For each article, determine whether the sentiment is positive, neutral, or negative.`
    );
    
    return {
      news: response.articles as NewsItem[],
      status: `News Tool Complete: Summarized latest news for ${state.ticker}.`
    };
  } catch (error) {
    console.error("Error in newsToolNode:", error);
    throw new Error(`News node failed: ${(error as Error).message}`);
  }
};

// 4. Competitor Tool Node
const competitorToolNode = async (state: typeof AgentStateAnnotation.State) => {
  console.log(`[LangGraph] Node: Competitor Tool - Industry: "${state.company?.industry}"`);

  if (state.useDemo && state.demoReport) {
    return {
      competitors: state.demoReport.competitors,
      status: "Competitor Tool: Analyzed competitor landscape."
    };
  }

  try {
    const llm = getLLM({
      openaiKey: state.openaiKey,
      geminiKey: state.geminiKey,
      preferOpenAI: state.preferOpenAI
    });
    
    const structuredLlm = llm.withStructuredOutput(CompetitorsListSchema);
    const response = await structuredLlm.invoke(
      `Identify 2-3 major competitors of ${state.company?.name} (Ticker: ${state.ticker}) in the ${state.company?.industry} sector. Compare their market cap, PE ratio, and revenue growth. Specify the key strength or competitive differentiator for each competitor.`
    );
    
    return {
      competitors: response.competitors as CompetitorComparison[],
      status: `Competitor Tool Complete: Mapped rival products in the ${state.company?.industry} industry.`
    };
  } catch (error) {
    console.error("Error in competitorToolNode:", error);
    throw new Error(`Competitor node failed: ${(error as Error).message}`);
  }
};

// 5. Research Aggregator Node
const researchAggregatorNode = async () => {
  console.log(`[LangGraph] Node: Research Aggregator - Merging gathered information...`);
  // This is a utility node that merges the gathered pieces and prepares them for the deep LLM analysis.
  return {
    status: `Aggregated data. Initiating deep SWOT & Thesis generation...`
  };
};

// 6. LLM Analysis Node
const llmAnalysisNode = async (state: typeof AgentStateAnnotation.State) => {
  console.log(`[LangGraph] Node: LLM Analysis - Crafting SWOT and investment thesis...`);

  if (state.useDemo && state.demoReport) {
    return {
      swot: state.demoReport.swot,
      recommendation: state.demoReport.recommendation,
      confidence: state.demoReport.confidence,
      summary: state.demoReport.summary,
      strengths: state.demoReport.strengths,
      weaknesses: state.demoReport.weaknesses,
      risks: state.demoReport.risks,
      thesis: state.demoReport.thesis,
      finalVerdict: state.demoReport.finalVerdict,
      status: "LLM Analysis: Completed SWOT, thesis and final recommendation."
    };
  }

  try {
    const llm = getLLM({
      openaiKey: state.openaiKey,
      geminiKey: state.geminiKey,
      preferOpenAI: state.preferOpenAI
    });
    
    const prompt = `Perform a comprehensive investment analysis on ${state.company?.name} (${state.ticker}).
Here is the aggregated data gathered so far:
1. Overview: ${JSON.stringify(state.company)}
2. Financials: ${JSON.stringify(state.financials)}
3. News: ${JSON.stringify(state.news)}
4. Competitors: ${JSON.stringify(state.competitors)}

Based on this data, construct:
- A SWOT analysis (Strengths, Weaknesses, Opportunities, Threats/Risks) with 3 bullet points each.
- A final investment decision: either "INVEST" or "PASS".
- An analysis confidence level (0 to 100%).
- A short summarizing paragraph.
- Bulleted highlights of top strengths, weaknesses, and key risks (3 each).
- A detailed, markdown-formatted long investment thesis (2-3 paragraphs).
- A concluding verdict indicating execution guidelines.`;

    const structuredLlm = llm.withStructuredOutput(FinalReportSchema);
    const response = await structuredLlm.invoke(prompt);
    
    // We also generate the SWOT analysis inside the same node for consistency
    const swotStructuredLlm = llm.withStructuredOutput(SWOTAnalysisSchema);
    const swotResponse = await swotStructuredLlm.invoke(
      `Based on the company ${state.company?.name} (${state.ticker}) and its details, provide a SWOT analysis list: 3 items for strengths, 3 for weaknesses, 3 for opportunities, and 3 for risks.`
    );
    
    return {
      swot: swotResponse as SWOTAnalysis,
      recommendation: response.recommendation,
      confidence: response.confidence,
      summary: response.summary,
      strengths: response.strengths,
      weaknesses: response.weaknesses,
      risks: response.risks,
      thesis: response.thesis,
      finalVerdict: response.finalVerdict,
      status: "LLM Analysis Complete: SWOT, thesis, and decision generated."
    };
  } catch (error) {
    console.error("Error in llmAnalysisNode:", error);
    throw new Error(`LLM analysis node failed: ${(error as Error).message}`);
  }
};

// 7. Investment Scoring Node
const investmentScoringNode = async (state: typeof AgentStateAnnotation.State) => {
  console.log(`[LangGraph] Node: Investment Scoring - Calculating quantitative score...`);

  if (state.useDemo && state.demoReport) {
    return {
      score: state.demoReport.score,
      status: "Investment Scoring: Calculated rating metrics."
    };
  }

  try {
    const llm = getLLM({
      openaiKey: state.openaiKey,
      geminiKey: state.geminiKey,
      preferOpenAI: state.preferOpenAI
    });

    const prompt = `Calculate the quantitative Investment Score for ${state.company?.name} (${state.ticker}).
Review this research metadata:
- Financials: ${JSON.stringify(state.financials)}
- Competitors: ${JSON.stringify(state.competitors)}
- News Sentiment: ${JSON.stringify(state.news)}
- Investment recommendation: ${state.recommendation}

Provide a numerical breakdown matching these weights:
1. Financial Health (Max 30 points)
2. Growth Metrics (Max 20 points)
3. Leadership Quality (Max 10 points)
4. Competitive Advantage/Moat (Max 15 points)
5. Risk Minimization (Max 15 points) - Give a high score if risks are low/acceptable.
6. Recent News Sentiment (Max 10 points)

Ensure the scores are integers within their respective limits.`;

    const structuredLlm = llm.withStructuredOutput(ScoringSchema);
    const response = await structuredLlm.invoke(prompt);
    
    const overall = response.financialHealth + response.growth + response.leadership + 
                    response.competitiveAdvantage + response.risk + response.newsSentiment;
                    
    return {
      score: {
        ...response,
        overall
      },
      status: `Scoring Complete: Calculated score of ${overall}/100.`
    };
  } catch (error) {
    console.error("Error in investmentScoringNode:", error);
    throw new Error(`Scoring node failed: ${(error as Error).message}`);
  }
};

// 8. Final Report Node
const finalReportNode = async (state: typeof AgentStateAnnotation.State) => {
  console.log(`[LangGraph] Node: Final Report - Consolidating deliverables...`);
  
  const report: InvestmentReport = {
    company: state.company!,
    financials: state.financials!,
    news: state.news!,
    competitors: state.competitors!,
    swot: state.swot!,
    score: state.score!,
    recommendation: state.recommendation!,
    confidence: state.confidence!,
    summary: state.summary!,
    strengths: state.strengths!,
    weaknesses: state.weaknesses!,
    risks: state.risks!,
    thesis: state.thesis!,
    finalVerdict: state.finalVerdict!
  };

  return {
    report,
    status: `Research analysis complete for ${state.company?.name}. Final recommendation: ${state.recommendation}.`
  };
};

// Construct and Compile the StateGraph
const workflow = new StateGraph(AgentStateAnnotation)
  .addNode("companySearch", companySearchNode)
  .addNode("financialTool", financialToolNode)
  .addNode("newsTool", newsToolNode)
  .addNode("competitorTool", competitorToolNode)
  .addNode("researchAggregator", researchAggregatorNode)
  .addNode("llmAnalysis", llmAnalysisNode)
  .addNode("investmentScoring", investmentScoringNode)
  .addNode("finalReport", finalReportNode)
  
  .addEdge("__start__", "companySearch")
  .addEdge("companySearch", "financialTool")
  .addEdge("financialTool", "newsTool")
  .addEdge("newsTool", "competitorTool")
  .addEdge("competitorTool", "researchAggregator")
  .addEdge("researchAggregator", "llmAnalysis")
  .addEdge("llmAnalysis", "investmentScoring")
  .addEdge("investmentScoring", "finalReport")
  .addEdge("finalReport", "__end__");

export const investmentAgentGraph = workflow.compile();

/**
 * Executes investment research for a given query, supporting streaming node updates.
 * @param companyQuery Name of the company to analyze
 * @param options Custom API Keys
 * @param onUpdate Callback invoked after each node executes
 */
export async function runInvestmentResearch(
  companyQuery: string,
  options: LLMOptions & { onUpdate?: (nodeName: string, state: Partial<AgentState>) => void } = {}
): Promise<InvestmentReport> {
  const { onUpdate, ...llmOpts } = options;
  const companyKey = companyQuery.trim().toLowerCase();
  
  // Decide whether to run in Demo mode
  let useDemo = false;
  let demoReport: InvestmentReport | undefined = undefined;
  
  const hasKeys = (llmOpts.openaiKey || llmOpts.geminiKey || process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY);
  
  if (!hasKeys) {
    useDemo = true;
    if (fallbackReports[companyKey]) {
      demoReport = fallbackReports[companyKey];
    } else {
      demoReport = generateGenericReport(companyQuery);
    }
  }

  const initialState = {
    companyName: companyQuery,
    openaiKey: llmOpts.openaiKey || "",
    geminiKey: llmOpts.geminiKey || "",
    preferOpenAI: llmOpts.preferOpenAI || false,
    useDemo,
    demoReport,
    status: "Initializing Investment Research Workflow..."
  };

  // Compile standard stream/state transitions
  try {
    const stream = await investmentAgentGraph.stream(initialState, {
      streamMode: "updates"
    });

    let currentState: Partial<AgentState> = { ...initialState };

    for await (const chunk of stream) {
      const nodeName = Object.keys(chunk)[0];
      const nodeOutput = (chunk as Record<string, unknown>)[nodeName] as Partial<AgentState>;
      
      currentState = {
        ...currentState,
        ...nodeOutput
      };

      if (onUpdate) {
        onUpdate(nodeName, {
          companyName: currentState.companyName,
          ticker: currentState.ticker,
          company: currentState.company,
          financials: currentState.financials,
          news: currentState.news,
          competitors: currentState.competitors,
          swot: currentState.swot,
          score: currentState.score,
          recommendation: currentState.recommendation,
          confidence: currentState.confidence,
          summary: currentState.summary,
          status: currentState.status,
          error: currentState.error
        });
      }
    }

    if (!currentState.report) {
      throw new Error("Final report was not compiled in the graph.");
    }

    return currentState.report;
  } catch (error) {
    console.error("[Investment Agent Graph Execution Failed]:", error);
    throw error;
  }
}
