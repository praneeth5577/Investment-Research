export interface CompanyOverview {
  name: string;
  ticker: string;
  ceo: string;
  industry: string;
  hq: string;
  description: string;
}

export interface FinancialMetrics {
  revenue: string;      // e.g. "$385.7B"
  netProfit: string;    // e.g. "$97.0B"
  eps: string;          // e.g. "$6.13"
  marketCap: string;    // e.g. "$3.1T"
  peRatio: string;      // e.g. "31.2"
  debt: string;         // e.g. "$100B"
  cashFlow: string;     // e.g. "$110B"
  profitMargin: string; // e.g. "25.1%"
  revenueGrowth: string;// e.g. "8.5%"
}

export interface NewsItem {
  headline: string;
  source: string;
  url?: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  summary: string;
}

export interface CompetitorComparison {
  name: string;
  ticker: string;
  marketCap: string;
  peRatio: string;
  revenueGrowth: string;
  strength: string;
}

export interface SWOTAnalysis {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  risks: string[];
}

export interface InvestmentScoreBreakdown {
  financialHealth: number; // Max 30
  growth: number;          // Max 20
  leadership: number;      // Max 10
  competitiveAdvantage: number; // Max 15
  risk: number;            // Max 15
  newsSentiment: number;   // Max 10
  overall: number;         // Sum of the above (0-100)
}

export interface InvestmentReport {
  company: CompanyOverview;
  financials: FinancialMetrics;
  news: NewsItem[];
  competitors: CompetitorComparison[];
  swot: SWOTAnalysis;
  score: InvestmentScoreBreakdown;
  recommendation: 'INVEST' | 'PASS';
  confidence: number; // e.g. 92
  summary: string;
  strengths: string[];
  weaknesses: string[];
  risks: string[];
  thesis: string; // Markdown supported long thesis
  finalVerdict: string;
}

export interface AgentState {
  companyName: string;
  openaiKey?: string;
  geminiKey?: string;
  preferOpenAI?: boolean;
  useDemo?: boolean;
  demoReport?: InvestmentReport;
  
  ticker?: string;
  company?: CompanyOverview;
  financials?: FinancialMetrics;
  news?: NewsItem[];
  competitors?: CompetitorComparison[];
  swot?: SWOTAnalysis;
  score?: InvestmentScoreBreakdown;
  recommendation?: 'INVEST' | 'PASS';
  confidence?: number;
  summary?: string;
  strengths?: string[];
  weaknesses?: string[];
  risks?: string[];
  thesis?: string;
  finalVerdict?: string;
  
  report?: InvestmentReport;
  status: string;
  error?: string;
}
