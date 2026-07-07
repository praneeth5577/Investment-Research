# AI Investment Research Agent

A production-ready, high-fidelity AI Investment Research Agent that behaves like a hybrid of **ChatGPT**, **Perplexity**, and a **Bloomberg Terminal**. 

This application uses a multi-node **LangGraph.js** state machine running on **Next.js 15 (App Router)** to research, synthesize, and rate equities. It automatically outputs a final recommendation (**INVEST** or **PASS**) alongside structured metrics, SWOT matrices, competitive comparisons, and an institutional-grade investment thesis.

---

## 🎯 Features

- **Autonomous Research Engine**: Runs a sequential state graph to discover and catalog corporate metrics.
- **Structured Scoring System**: Evaluates and weights companies across 6 domains (Financials, Growth, Leadership, Moats, Risks, Sentiment) to calculate an Overall Score (0-100) with color-coded risk alerts.
- **Bloomberg-Style Glassmorphism UI**: Beautiful, premium dark mode layout (`#0B1120`) featuring custom SVG circular dials, interactive SWOT quadrants, and interactive tables.
- **Server-Sent Events (SSE) Streaming**: Real-time progress checklist mapping each active node of the LangGraph workflow.
- **Dynamic Adaptability (Dual-Mode)**:
  - **Live LLM Agent Mode**: Uses Gemini 2.5 / GPT-4o with structured JSON outputs when keys are supplied.
  - **High-Fidelity Demo Mode**: Runs simulated executions for popular sample companies (Apple, Tesla, Microsoft, NVIDIA, Infosys, TCS) and generates dynamic templates for others when credentials are not configured.
- **Instant Report Downloads**: Exports compiled findings directly into fully-formatted Markdown files.

---

## 🏗️ Architecture & Agent Workflow

The backend leverages a modular **LangGraph.js** `StateGraph` running on serverless Next.js API routes. Each research category is handled by an isolated node:

```mermaid
graph TD
    START([Start / User Query]) --> Search[Company Search Node]
    Search --> Finance[Financial Tool Node]
    Finance --> News[News Tool Node]
    News --> Competitor[Competitor Tool Node]
    Competitor --> Aggregator[Research Aggregator Node]
    Aggregator --> LLM[LLM Analysis Node]
    LLM --> Scoring[Investment Scoring Node]
    Scoring --> FinalReport[Final Report Node]
    FinalReport --> END([End / SSE Compiled Output])
```

### LangGraph Node Breakdown
1. **Company Search Node**: Resolves company name to ticker symbol and profiles key details (CEO, HQ, Industry, Description).
2. **Financial Tool Node**: Collects critical financial metrics (Revenue, Profits, Margin, P/E, EPS, Cash Flow, Debt).
3. **News Tool Node**: Scrapes recent headlines and categorizes sentiment (positive, neutral, negative).
4. **Competitor Tool Node**: Maps rival products and compares core numbers (Market Cap, growth, moats).
5. **Research Aggregator Node**: Merges inputs and formats state contexts.
6. **LLM Analysis Node**: Generates SWOT lists and drafts a long-form investment thesis.
7. **Investment Scoring Node**: Normalizes metrics and calculates weights (Financials 30%, Growth 20%, Moats 15%, Risks 15%, Sentiment 10%, Leadership 10%).
8. **Final Report Node**: Consolidates fields and streams final outputs back to the client interface.

---

## 💻 Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lucide Icons, Recharts.
- **Backend**: Next.js App Router (API Routes).
- **AI & Workflows**: `@langchain/langgraph`, `@langchain/core`, `@langchain/openai`, `@google/genai` (Gemini API), Zod.
- **State Management**: React Hooks & Context.

---

## 🛠️ Installation & Setup

1. **Clone and Install Dependencies**:
   ```bash
   git clone <repository-url>
   cd investment-agent
   npm install --legacy-peer-deps
   ```

2. **Configure Environment Variables**:
   Create a `.env.local` file in the root directory:
   ```env
   # Set either or both:
   GEMINI_API_KEY=your_gemini_api_key
   OPENAI_API_KEY=your_openai_api_key
   ```
   *Note: If no environment variables are defined, the application will default to **Demo Mode** or retrieve keys entered directly via the frontend Config panel (stored in your browser's session storage).*

3. **Launch Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ⚖️ Trade-offs & Future Improvements

- **Time-Series Charts**: Recharts is currently used for radar scores. Adding historical financial trend lines (revenue vs. profits over 5 years) would improve quantitative evaluation.
- **Serverless Execution Limits**: Vercel Serverless Functions have a maximum timeout (typically 10-15s on Hobby tiers). To run complex workflows with multiple scraping steps, a WebSocket connection or long-polling task manager on an edge network would prevent connection interruptions.
- **Real-Time Data Parsing**: In pure local/offline demo modes, the agent utilizes cached databases. Integrating a live market data API (such as Alpha Vantage or Polygon.io) would make the financials 100% real-time.

---

## 🚀 Deployment (Vercel)

The codebase is optimized for deployment on Vercel:

1. Import your repository into the Vercel Dashboard.
2. In Project Settings, configure the Environment Variables (`GEMINI_API_KEY` / `OPENAI_API_KEY`).
3. Click **Deploy**. Vercel will build the application using Next.js 15 server optimization.
