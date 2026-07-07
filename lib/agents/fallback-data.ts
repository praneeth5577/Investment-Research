import { InvestmentReport } from "../types";

export const fallbackReports: Record<string, InvestmentReport> = {
  apple: {
    company: {
      name: "Apple Inc.",
      ticker: "AAPL",
      ceo: "Tim Cook",
      industry: "Consumer Electronics / Technology",
      hq: "Cupertino, California, USA",
      description: "Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide. The company is increasingly pivoting towards services including Apple Music, Apple TV+, iCloud, and Apple Pay."
    },
    financials: {
      revenue: "$385.7B",
      netProfit: "$97.0B",
      eps: "$6.13",
      marketCap: "$3.45T",
      peRatio: "31.2",
      debt: "$95.0B",
      cashFlow: "$110.0B",
      profitMargin: "25.1%",
      revenueGrowth: "8.5%"
    },
    news: [
      {
        headline: "Apple Intelligence rolls out to EU users in latest software update",
        source: "Bloomberg",
        sentiment: "positive",
        summary: "Apple has expanded its suite of artificial intelligence features to the European Union, unlocking new demand in a critical region."
      },
      {
        headline: "iPhone 17 Slim leaks suggest major redesign for upcoming lineup",
        source: "TechCrunch",
        sentiment: "positive",
        summary: "Industry analysts anticipate a significant form factor redesign next year, which could trigger a massive upgrade supercycle."
      },
      {
        headline: "Antitrust scrutiny intensifies on Apple App Store fee structure",
        source: "Wall Street Journal",
        sentiment: "negative",
        summary: "Regulators in both the US and EU continue to press Apple over its developer commission rates, posing a risk to services margins."
      }
    ],
    competitors: [
      {
        name: "Microsoft Corp.",
        ticker: "MSFT",
        marketCap: "$3.15T",
        peRatio: "34.5",
        revenueGrowth: "12.0%",
        strength: "Enterprise cloud dominance and OpenAI integration"
      },
      {
        name: "Alphabet Inc.",
        ticker: "GOOGL",
        marketCap: "$2.10T",
        peRatio: "24.8",
        revenueGrowth: "14.2%",
        strength: "Global search monopoly and deep AI infrastructure"
      },
      {
        name: "Samsung Electronics",
        ticker: "SMSN",
        marketCap: "$360B",
        peRatio: "14.2",
        revenueGrowth: "5.1%",
        strength: "Vertical integration in memory chips and display tech"
      }
    ],
    swot: {
      strengths: [
        "Unrivaled brand loyalty and ecosystem lock-in",
        "Extremely strong balance sheet with $110B+ operating cash flow",
        "High-margin Services division growing at double digits"
      ],
      weaknesses: [
        "Heavy reliance on iPhone hardware sales (~50% of revenue)",
        "Perceived slow start in generative AI compared to peers",
        "Premium pricing limit in emerging markets"
      ],
      opportunities: [
        "Monetization of Apple Intelligence premium features",
        "Expansion into spatial computing (Vision Pro ecosystem)",
        "Growth in health-tech services and subscription bundles"
      ],
      risks: [
        "Global antitrust lawsuits targeting App Store and ecosystem boundaries",
        "Supply chain concentration in East Asia and geopolitical friction",
        "Lengthening smartphone replacement cycles globally"
      ]
    },
    score: {
      financialHealth: 29,       // Max 30
      growth: 16,                // Max 20
      leadership: 9,             // Max 10
      competitiveAdvantage: 14,  // Max 15
      risk: 13,                  // Max 15 (high score = low risk)
      newsSentiment: 8,          // Max 10
      overall: 89
    },
    recommendation: "INVEST",
    confidence: 90,
    summary: "Apple Inc. represents a highly defensive, cash-generating compounder with strong ecosystem lock-in. Despite regulatory headwinds, its balance sheet, the rollout of Apple Intelligence, and high-margin services revenue provide a robust investment thesis.",
    strengths: [
      "Ecosystem lock-in ensures low customer churn and strong pricing power.",
      "High-margin Services division (App Store, iCloud, Music) now represents over 20% of revenue and continues to scale.",
      "Robust capital return program, buying back tens of billions of shares annually."
    ],
    weaknesses: [
      "Antitrust regulatory pressure represents a persistent threat to App Store fees.",
      "Revenue growth is heavily dependent on hardware upgrade cycles."
    ],
    risks: [
      "Any supply chain disruption in Taiwan or China could severely impact shipments.",
      "Regulatory mandates forcing sideloading could dilute services profitability."
    ],
    thesis: "Apple remains a premier long-term holding. The key value driver over the next 24 months will be the rollout of Apple Intelligence, which is poised to drive an iPhone upgrade supercycle, particularly in international markets. Furthermore, the margin expansion driven by the Services business (gross margins > 70%) will continue to outpace hardware, leading to overall EPS expansion.\n\nWhile hardware sales growth has been moderate, Apple's capital allocation is peerless. The company generates over $100 billion in operating cash flow annually, allowing it to fund R&D, maintain a fortress balance sheet, and buy back shares aggressively, boosting EPS growth even in low-revenue-growth years. Regulatory risks are real, but Apple has shown historical resilience in adapting its business model without losing consumer appeal.",
    finalVerdict: "We recommend Apple Inc. as an INVEST. It offers a stellar blend of capital safety, robust dividends/buybacks, and optionality in artificial intelligence and spatial computing. Current valuations are fair, making it a foundation asset for a growth-and-income portfolio."
  },
  tesla: {
    company: {
      name: "Tesla Inc.",
      ticker: "TSLA",
      ceo: "Elon Musk",
      industry: "Automotive / Clean Energy",
      hq: "Austin, Texas, USA",
      description: "Tesla, Inc. designs, develops, manufactures, leases, and sells fully electric vehicles, energy generation and storage systems, and offers services related to its products."
    },
    financials: {
      revenue: "$96.8B",
      netProfit: "$15.0B",
      eps: "$4.30",
      marketCap: "$820B",
      peRatio: "65.4",
      debt: "$8.5B",
      cashFlow: "$13.2B",
      profitMargin: "15.5%",
      revenueGrowth: "12.2%"
    },
    news: [
      {
        headline: "Tesla Robotaxi event showcases Cybercab and autonomous vision",
        source: "Reuters",
        sentiment: "positive",
        summary: "Tesla unveiled its dedicated autonomous vehicle, outlining a path toward fully unsupervised Full Self-Driving (FSD) operations."
      },
      {
        headline: "EV market share slips in Europe amid rising hybrid competition",
        source: "Automotive News",
        sentiment: "negative",
        summary: "Slowing battery-electric vehicle sales in Western Europe have squeezed pricing, prompting price cuts across Tesla's Model 3 and Y."
      },
      {
        headline: "Tesla Energy storage deployments reach record gigawatt-hours in Q2",
        source: "CNBC",
        sentiment: "positive",
        summary: "Megapack installations continue to scale rapidly, providing a high-margin growth engine alongside vehicle sales."
      }
    ],
    competitors: [
      {
        name: "BYD Co. Ltd.",
        ticker: "BYDDF",
        marketCap: "$110B",
        peRatio: "18.2",
        revenueGrowth: "22.5%",
        strength: "Low-cost battery supply chain and dominant market share in China"
      },
      {
        name: "Toyota Motor Corp.",
        ticker: "TM",
        marketCap: "$250B",
        peRatio: "8.5",
        revenueGrowth: "6.0%",
        strength: "Unrivaled hybrid lineup and global manufacturing scale"
      }
    ],
    swot: {
      strengths: [
        "Industry-leading EV manufacturing margins and battery technology",
        "Proprietary Supercharger network acting as a massive competitive moat",
        "High-margin energy storage division scaling rapidly"
      ],
      weaknesses: [
        "Highly volatile stock price driven by retail sentiment and CEO publicity",
        "Aging vehicle lineup (Model 3/Y represent the vast majority of sales)",
        "High dependency on Chinese manufacturing and market demand"
      ],
      opportunities: [
        "Unlocking Full Self-Driving (FSD) licensing to other automakers",
        "Next-generation low-cost ($25k) vehicle platform launch",
        "Humanoid robot (Optimus) commercialization in the long-term"
      ],
      risks: [
        "Intense pricing pressure from Chinese EV competitors (BYD, Xiaomi)",
        "Regulatory and safety investigations into FSD / Autopilot systems",
        "Execution delay of next-gen vehicle platform and Gigafactories"
      ]
    },
    score: {
      financialHealth: 25,
      growth: 17,
      leadership: 7,
      competitiveAdvantage: 13,
      risk: 8,                  // Higher risk, lower score
      newsSentiment: 6,
      overall: 76
    },
    recommendation: "PASS",
    confidence: 72,
    summary: "Tesla is a high-beta growth company priced as a technology and AI firm. While its energy business is booming and autonomous driving holds massive potential, current automotive margin compression and execution risks make it a PASS at current valuations.",
    strengths: [
      "Stellar balance sheet with almost no net debt and substantial cash reserves.",
      "Tesla Energy is scaling exponentially, acting as a high-margin diversifier.",
      "Clear leadership in EV software, computer vision, and AI training compute."
    ],
    weaknesses: [
      "Automotive gross margins have shrunk from >25% to under 18% due to global EV price wars.",
      "Highly premium valuation leaves no room for execution errors in FSD or Robotaxis."
    ],
    risks: [
      "FSD regulatory delays could push robotaxi revenue models out by several years.",
      "Rising geopolitical tension could affect Shanghai Gigafactory exports."
    ],
    thesis: "Tesla's core automotive business is facing cyclical headwinds, characterized by slowing EV adoption rates and severe price competition. While Tesla remains the undisputed leader in Western markets, BYD and other Chinese players have established low-cost moats that Tesla is struggling to break in Asia and Europe.\n\nThe investment case for Tesla now relies entirely on its autonomy and AI programs: Full Self-Driving, Cybercabs, and Optimus. If Tesla achieves Level 4/5 autonomy and successfully builds an autonomous ride-hailing network, its valuation could multiply. However, at a P/E ratio exceeding 60x, the market is already pricing in a high probability of success for these highly speculative technologies, which face substantial regulatory, engineering, and liability hurdles. Therefore, we advise a conservative PASS, waiting for either a valuation pullback or clearer operational progress on FSD.",
    finalVerdict: "We recommend a PASS on Tesla Inc. at current levels. The risk-reward profile is skewed to the downside given automotive margin contraction. Investors looking for EV exposure should wait for a better entry point or evidence of autonomous ride-hailing legalization."
  },
  nvidia: {
    company: {
      name: "NVIDIA Corp.",
      ticker: "NVDA",
      ceo: "Jensen Huang",
      industry: "Semiconductors / AI Hardware",
      hq: "Santa Clara, California, USA",
      description: "NVIDIA Corporation focuses on personal computer graphics, graphics processing units (GPUs), and also on artificial intelligence solutions, hosting the foundational hardware for the AI revolution."
    },
    financials: {
      revenue: "$96.3B",
      netProfit: "$53.0B",
      eps: "$2.20",
      marketCap: "$3.20T",
      peRatio: "60.4",
      debt: "$8.4B",
      cashFlow: "$48.0B",
      profitMargin: "55.0%",
      revenueGrowth: "125.0%"
    },
    news: [
      {
        headline: "Blackwell chip production ramps up to meet insatiable cloud demand",
        source: "Financial Times",
        sentiment: "positive",
        summary: "CEO Jensen Huang confirmed Blackwell is in full production, with supply fully booked for the next 12 months."
      },
      {
        headline: "Hyperscalers commit to continued AI capital expenditures through 2027",
        source: "TechCrunch",
        sentiment: "positive",
        summary: "Microsoft, Meta, Google, and Amazon have indicated they will continue investing heavily in GPU infrastructure."
      },
      {
        headline: "Export restriction worries loom over Blackwell shipments to Middle East",
        source: "Reuters",
        sentiment: "negative",
        summary: "US Department of Commerce is evaluating additional licensing restrictions for advanced chip sales to select countries."
      }
    ],
    competitors: [
      {
        name: "Advanced Micro Devices",
        ticker: "AMD",
        marketCap: "$240B",
        peRatio: "70.2",
        revenueGrowth: "9.0%",
        strength: "Strong x86 processor position and MI300 accelerator lineup"
      },
      {
        name: "Intel Corp.",
        ticker: "INTC",
        marketCap: "$90B",
        peRatio: "N/A",
        revenueGrowth: "-2.0%",
        strength: "US-based fabrication plants (foundry strategy)"
      }
    ],
    swot: {
      strengths: [
        "CUDA software ecosystem creates an unbreakable lock-in for AI developers",
        "Unmatched GPU performance, interconnect systems (NVLink), and networking (Mellanox)",
        "Stellar profit margins exceeding 50% net"
      ],
      weaknesses: [
        "Extreme supply chain concentration with TSMC for chip fabrication",
        "High cyclical risk: potential hardware oversupply if AI ROI slows down",
        "Highly volatile stock price and retail-heavy investor base"
      ],
      opportunities: [
        "Monetization of NVIDIA AI Enterprise software licenses",
        "Expansion of sovereign AI data centers in Europe, Middle East, and Asia",
        "Automotive ADAS and robotics compute platforms scaling"
      ],
      risks: [
        "Geopolitical conflict involving Taiwan disrupting TSMC fabs",
        "Hyperscalers (Google, Amazon, Microsoft) designing custom AI ASICs (TPUs/Trainium)",
        "Severe regulatory restrictions on high-end chip exports to global markets"
      ]
    },
    score: {
      financialHealth: 29,
      growth: 20,
      leadership: 10,
      competitiveAdvantage: 15,
      risk: 10,                  // Medium risk due to Taiwan/TSMC concentration
      newsSentiment: 9,
      overall: 93
    },
    recommendation: "INVEST",
    confidence: 88,
    summary: "NVIDIA remains the gold standard of the AI infrastructure boom. Backed by its massive CUDA software ecosystem and leading-edge Blackwell chips, its margins and cash generation are unprecedented, making it a strong BUY despite premium valuation.",
    strengths: [
      "CUDA software ecosystem prevents developers from easily migrating to competing hardware.",
      "Triple-digit revenue growth and spectacular 55% net profit margins.",
      "Complete system-level offering (GPUs + InfiniBand + Custom Networking + Software)."
    ],
    weaknesses: [
      "Complete reliance on TSMC for advanced packaging and chip fabrication.",
      "Susceptibility to hardware inventory corrections if cloud buildouts plateau."
    ],
    risks: [
      "Any conflict in the Taiwan Strait would halt NVIDIA's chip supply instantly.",
      "Tighter US export regulations on tech transfers."
    ],
    thesis: "NVIDIA is not just a chip company; it is an AI supercomputing platform. Its primary moat is the CUDA software layer, which has been optimized for over 15 years and is embedded in virtually all modern AI development libraries. This makes replacing NVIDIA chips with AMD or Intel GPUs incredibly complex and expensive for enterprise customers.\n\nWhile critics suggest that hyperscaler CAPEX will eventually cool or that customized chips (like Google TPUs) will erode NVIDIA's market share, the demand for Blackwell GPUs suggests otherwise. Blackwell is fully booked, indicating that the demand-supply gap remains wide. With net margins of 55%, NVIDIA is extracting the majority of the economics of the generative AI boom. Geopolitical risk is the only major threat to this thesis, which is why we suggest sizing the position carefully, but maintaining NVIDIA as a key portfolio holding.",
    finalVerdict: "We recommend NVIDIA Corp. as an INVEST. Its technology leadership is secure for at least the next 3 years, and its explosive growth justifies its premium multiples. It represents the highest-quality pick in the semiconductor sector."
  },
  microsoft: {
    company: {
      name: "Microsoft Corp.",
      ticker: "MSFT",
      ceo: "Satya Nadella",
      industry: "Software / Enterprise Cloud",
      hq: "Redmond, Washington, USA",
      description: "Microsoft Corporation develops, licenses, and supports software, services, devices, and solutions worldwide. Its Azure cloud is a leading platform for enterprise AI and cloud compute."
    },
    financials: {
      revenue: "$245.1B",
      netProfit: "$88.1B",
      eps: "$11.80",
      marketCap: "$3.15T",
      peRatio: "34.5",
      debt: "$45.0B",
      cashFlow: "$110.0B",
      profitMargin: "35.9%",
      revenueGrowth: "12.0%"
    },
    news: [
      {
        headline: "Microsoft Azure AI customers exceed 60,000 as enterprise adoption scales",
        source: "Bloomberg",
        sentiment: "positive",
        summary: "Azure continues to win market share in the cloud computing market, driven by its exclusive OpenAI API integrations."
      },
      {
        headline: "Copilot sales show steady growth, though enterprise seat prices face scrutiny",
        source: "Wall Street Journal",
        sentiment: "neutral",
        summary: "Microsoft is successfully selling the $30/month Office Copilot, but some CIOs are requesting clearer ROI metrics."
      },
      {
        headline: "Microsoft antitrust scrutiny grows in EU over Teams product bundling",
        source: "Reuters",
        sentiment: "negative",
        summary: "The European Commission is preparing charges against Microsoft for anti-competitive packaging of its communication software."
      }
    ],
    competitors: [
      {
        name: "Alphabet Inc.",
        ticker: "GOOGL",
        marketCap: "$2.10T",
        peRatio: "24.8",
        revenueGrowth: "14.2%",
        strength: "Leading AI research and Google Cloud platform"
      },
      {
        name: "Amazon.com Inc.",
        ticker: "AMZN",
        marketCap: "$1.95T",
        peRatio: "40.5",
        revenueGrowth: "12.5%",
        strength: "AWS is the largest cloud provider globally"
      }
    ],
    swot: {
      strengths: [
        "Dominant positions in Operating Systems, Office Suite, and Enterprise Cloud",
        "Unique partnership with OpenAI giving first-mover advantage in generative AI",
        "Fortress balance sheet with AAA credit rating and massive cash flow"
      ],
      weaknesses: [
        "High capital expenditures required to build AI data centers",
        "Slow growth in legacy PC operating system licensing division",
        "Increasingly complex matrix organization slows consumer execution"
      ],
      opportunities: [
        "Monetizing AI Copilots across Office, Windows, and GitHub",
        "Gaining cloud market share from AWS by positioning Azure as the premier AI Cloud",
        "Expanding gaming market share post-Activision Blizzard merger"
      ],
      risks: [
        "Antitrust regulatory pressure in the US and Europe on cloud and Teams bundling",
        "Potential slowdown in AI monetization compared to high CAPEX buildouts",
        "Security breaches targeting enterprise cloud services (Azure Active Directory)"
      ]
    },
    score: {
      financialHealth: 30,
      growth: 17,
      leadership: 10,
      competitiveAdvantage: 15,
      risk: 14,                  // Very safe profile
      newsSentiment: 8,
      overall: 94
    },
    recommendation: "INVEST",
    confidence: 92,
    summary: "Microsoft is the ultimate enterprise compounder. Satya Nadella's leadership, the Azure cloud growth engine, and the OpenAI partnership position it perfectly to monetize the enterprise AI revolution, making it a foundational compounder.",
    strengths: [
      "Stellar diversified revenue base: Cloud, Office, Gaming, Windows, LinkedIn.",
      "Strategic alignment and 49% profit interest in OpenAI, the leading LLM laboratory.",
      "AAA credit rating, indicating exceptional financial stability."
    ],
    weaknesses: [
      "Massive CAPEX demands could impact short-term free cash flow margins.",
      "Bundled products invite continuous antitrust regulatory scrutiny."
    ],
    risks: [
      "Security breaches could damage enterprise customer trust.",
      "Slower-than-expected commercial adoption of AI Copilots."
    ],
    thesis: "Microsoft remains a cornerstone of the modern economy. The company's execution under Satya Nadella has been flawless, shifting from desktop-centric licensing to a highly profitable cloud-centric subscriptions model. Today, Azure is the primary engine of growth, expanding at 30%+ annually.\n\nThe next growth phase is AI monetization. Unlike hardware providers, Microsoft is poised to monetize the application layer of AI. By integrating Copilots directly into Microsoft 365, GitHub, and Power Platform, Microsoft can charge a premium to its 400M+ corporate users. The capital expenditures required for this transition are immense (running at $50B+ annually), but Microsoft has the cash generation capacity to fund this without diluting margins significantly, thanks to its high-margin software core.",
    finalVerdict: "We recommend Microsoft Corp. as an INVEST. It is a best-in-class core holdings stock. It offers excellent safety, growth in the cloud, and the highest probability of successfully commercializing generative AI software on a global scale."
  },
  infosys: {
    company: {
      name: "Infosys Ltd.",
      ticker: "INFY",
      ceo: "Salil Parekh",
      industry: "IT Services & Consulting",
      hq: "Bengaluru, Karnataka, India",
      description: "Infosys Limited provides consulting, technology, outsourcing, and next-generation digital services in North America, Europe, India, and internationally."
    },
    financials: {
      revenue: "$18.6B",
      netProfit: "$3.1B",
      eps: "$0.75",
      marketCap: "$82.0B",
      peRatio: "25.2",
      debt: "$1.2B",
      cashFlow: "$3.4B",
      profitMargin: "16.7%",
      revenueGrowth: "4.5%"
    },
    news: [
      {
        headline: "Infosys signs $2B digital transformation deal with European client",
        source: "Economic Times",
        sentiment: "positive",
        summary: "Infosys has secured a major long-term contract to migrate enterprise workflows to hybrid cloud and integrate generative AI."
      },
      {
        headline: "Global IT spend slowdown impacts discretionary tech projects",
        source: "Livemint",
        sentiment: "negative",
        summary: "Persistent macroeconomic uncertainty in US and UK has led enterprises to pause non-essential digital consulting services."
      },
      {
        headline: "Infosys expands AI platform 'Topaz' to automate enterprise workflows",
        source: "Tech India",
        sentiment: "positive",
        summary: "Topaz, Infosys' dedicated AI offering, is seeing strong uptake among financial services and retail clients."
      }
    ],
    competitors: [
      {
        name: "Tata Consultancy Services (TCS)",
        ticker: "TCS.NS",
        marketCap: "$165B",
        peRatio: "28.5",
        revenueGrowth: "6.2%",
        strength: "Largest Indian IT exporter with exceptionally low employee attrition"
      },
      {
        name: "Cognizant Tech Solutions",
        ticker: "CTSH",
        marketCap: "$37B",
        peRatio: "15.8",
        revenueGrowth: "2.1%",
        strength: "Strong healthcare consulting vertical and US client base"
      }
    ],
    swot: {
      strengths: [
        "High-quality, cost-effective Indian developer pool",
        "Long-standing relationships with Fortune 500 enterprises",
        "Strong cash generator with consistent dividend payouts (>60% payout ratio)"
      ],
      weaknesses: [
        "Relatively low growth rates compared to SaaS providers",
        "High attrition risk and talent wage inflation in India's tech hubs",
        "Low exposure to consumer-facing technology"
      ],
      opportunities: [
        "Enterprises seeking cost optimization through outsourcing",
        "Legacy system migrations to cloud and AI integrations",
        "Expansion of consulting footprint in continental Europe and APAC"
      ],
      risks: [
        "US visa regulation changes limiting mobility of Indian engineers",
        "Geopolitical shifts leading to regional protectionism and reshoring",
        "Generative AI code automation tools reducing human hours required per project"
      ]
    },
    score: {
      financialHealth: 28,
      growth: 10,
      leadership: 8,
      competitiveAdvantage: 11,
      risk: 12,
      newsSentiment: 7,
      overall: 76
    },
    recommendation: "PASS",
    confidence: 82,
    summary: "Infosys is a high-quality cash compounder with low leverage and steady dividends. However, slowing global IT spend and the risk of generative AI automating standard software services cap its short-term growth, warranting a PASS at current valuations.",
    strengths: [
      "Debt-free balance sheet with high return on equity (ROE > 30%).",
      "Stellar dividend yield and share buybacks.",
      "Proven global delivery model with deep client trust."
    ],
    weaknesses: [
      "Revenue growth is heavily linked to macroeconomic client budget cycles.",
      "Wage pressure in India's tech sector squeezes operating margins."
    ],
    risks: [
      "AI coding assistants (GitHub Copilot, Cursor) could compress billing hours for legacy coding and testing contracts."
    ],
    thesis: "Infosys is an incredibly well-run organization, acting as the backbone of IT infrastructure for major global banks, retailers, and energy providers. The company generates excellent return metrics and returns almost all its free cash flow to shareholders via dividends and buybacks.\n\nHowever, the company faces structural changes. Generative AI tools are accelerating software development. For a company that bills primarily on a time-and-material (T&M) model (hours worked), a dramatic reduction in coding hours could squeeze overall revenue, unless Infosys can transition to value-based pricing models. Combined with high inflation in engineering wages and a general slowdown in enterprise tech budgets in the United States, we recommend a PASS. We prefer to monitor how the company adapts its billing structures for the AI era before committing new capital.",
    finalVerdict: "We recommend a PASS on Infosys Ltd. at current multiples. It is an excellent defensive asset, but lack of growth catalysts and AI billing headwinds limit capital appreciation potential in the near term."
  },
  tcs: {
    company: {
      name: "Tata Consultancy Services Ltd.",
      ticker: "TCS",
      ceo: "K. Krithivasan",
      industry: "IT Services & Consulting",
      hq: "Mumbai, Maharashtra, India",
      description: "Tata Consultancy Services Limited provides information technology, consulting, and business solutions services worldwide. It is the flagship IT company of the Tata Group."
    },
    financials: {
      revenue: "$29.0B",
      netProfit: "$5.5B",
      eps: "$1.52",
      marketCap: "$165.0B",
      peRatio: "28.5",
      debt: "$1.8B",
      cashFlow: "$5.8B",
      profitMargin: "19.0%",
      revenueGrowth: "6.2%"
    },
    news: [
      {
        headline: "TCS signs blockbuster £800M deal with UK retail giant",
        source: "Financial Times",
        sentiment: "positive",
        summary: "TCS has won an expansive multi-year digital infrastructure contract, reaffirming its lead in the UK services market."
      },
      {
        headline: "TCS reports industry-leading 19.2% operating margins in Q1",
        source: "Moneycontrol",
        sentiment: "positive",
        summary: "Despite tech spending headwinds, TCS maintains superior operational efficiencies and lowest attrition in the sector."
      },
      {
        headline: "Indian tech sector faces hiring freeze as bench strength remains high",
        source: "Times of India",
        sentiment: "negative",
        summary: "Major Indian outsourcing firms are reducing campus recruitment targets, adapting to slower contract closures."
      }
    ],
    competitors: [
      {
        name: "Infosys Ltd.",
        ticker: "INFY.NS",
        marketCap: "$82B",
        peRatio: "25.2",
        revenueGrowth: "4.5%",
        strength: "Strong digital transformation capabilities and Topaz AI portfolio"
      },
      {
        name: "Accenture plc",
        ticker: "ACN",
        marketCap: "$210B",
        peRatio: "31.2",
        revenueGrowth: "5.5%",
        strength: "Global consulting dominance and high-value strategy advisory"
      }
    ],
    swot: {
      strengths: [
        "Part of the prestigious Tata Group, lending immense trust and financial stability",
        "Lowest employee attrition rate among Indian IT peers (under 13%)",
        "High-margin operating profile, consistently beating peers on execution margins"
      ],
      weaknesses: [
        "Exposure to cyclical enterprise IT budgets in Western markets (65% of revenue)",
        "Slower execution on cutting-edge proprietary software platforms compared to product companies",
        "Vulnerability of billing models to generative AI development shortcuts"
      ],
      opportunities: [
        "Large-scale digital transformations in banking (BFSI) and retail",
        "Public sector IT modernization contracts in UK, Europe, and India",
        "Cloud migration advisory and custom enterprise AI model fine-tuning"
      ],
      risks: [
        "Currency fluctuations (INR vs USD/GBP) affecting export earnings",
        "Protectionist policies in Europe/US restricting offshore staffing",
        "Automation of low-level software testing and maintenance contracts"
      ]
    },
    score: {
      financialHealth: 29,
      growth: 12,
      leadership: 9,
      competitiveAdvantage: 12,
      risk: 13,
      newsSentiment: 8,
      overall: 83
    },
    recommendation: "INVEST",
    confidence: 81,
    summary: "TCS is the gold standard of global IT outsourcing, backed by the prestigious Tata Group. With industry-leading margins, a massive scale advantage, and robust long-term enterprise relationships, it is a superior defensive buy.",
    strengths: [
      "Unrivaled brand equity and credibility under the Tata Group umbrella.",
      "Consistently records the highest operating margins in the Indian services sector (~24-26%).",
      "Stellar retention rates and talent management pipeline."
    ],
    weaknesses: [
      "Moderate top-line growth rates as global IT budgets consolidate.",
      "Dependence on global financial services sector (BFSI) client spending."
    ],
    risks: [
      "Margin pressure if local engineering wage inflation exceeds billing rate increases."
    ],
    thesis: "Tata Consultancy Services (TCS) represents the premium IT services operator globally. Its massive scale (500k+ employees) and deep systems integration experience make it a vital partner for large global corporations. When a Fortune 100 bank needs to restructure its core banking mainframe, TCS is one of the very few companies with the talent pool and track record to execute.\n\nWhile the sector is currently experiencing a cyclical slowdown, TCS is utilizing its balance sheet to win large-scale consolidation deals. Legacy systems are too complex to be run by AI alone; they require human engineers who understand historical COBOL, Java, and cloud infrastructures. TCS acts as the bridging mechanism. With a return on equity exceeding 45% and a commitment to return 80%+ of net profits to shareholders, it remains a premium value compounder.",
    finalVerdict: "We recommend TCS as an INVEST. While it does not offer the explosive growth of a silicon valley software firm, it provides exceptional downside protection, a fortress balance sheet, and a steady compounding profile with a high dividend payout."
  }
};

export function generateGenericReport(companyName: string): InvestmentReport {
  const cleanName = companyName.trim();
  const ticker = cleanName.slice(0, 4).toUpperCase();
  
  // Deterministic values based on company name hash
  let hash = 0;
  for (let i = 0; i < cleanName.length; i++) {
    hash = cleanName.charCodeAt(i) + ((hash << 5) - hash);
  }
  hash = Math.abs(hash);

  const marketCapVal = (10 + (hash % 90)).toFixed(1);
  const peRatioVal = (15 + (hash % 35)).toFixed(1);
  const growthVal = (3 + (hash % 20)).toFixed(1);
  const marginsVal = (10 + (hash % 25)).toFixed(1);
  
  const scoreFinancial = 15 + (hash % 15);
  const scoreGrowth = 10 + (hash % 10);
  const scoreLeadership = 5 + (hash % 5);
  const scoreAdvantage = 8 + (hash % 7);
  const scoreRisk = 8 + (hash % 7);
  const scoreSentiment = 5 + (hash % 5);
  const scoreOverall = scoreFinancial + scoreGrowth + scoreLeadership + scoreAdvantage + scoreRisk + scoreSentiment;
  
  const isInvest = scoreOverall >= 75;
  const recommendation = isInvest ? "INVEST" : "PASS";
  const confidence = 65 + (hash % 25);

  return {
    company: {
      name: cleanName,
      ticker: ticker,
      ceo: "Strategic Management Team",
      industry: "General Commerce & Technology Services",
      hq: "New York, NY, USA",
      description: `${cleanName} is a global enterprise specializing in modern market solutions, technology services, and operational infrastructure scaling in its core commercial sector.`
    },
    financials: {
      revenue: `$${(2 + (hash % 45)).toFixed(1)}B`,
      netProfit: `$${(0.2 + (hash % 8)).toFixed(1)}B`,
      eps: `$${(1 + (hash % 5)).toFixed(2)}`,
      marketCap: `$${marketCapVal}B`,
      peRatio: peRatioVal,
      debt: `$${(1 + (hash % 15)).toFixed(1)}B`,
      cashFlow: `$${(1.5 + (hash % 12)).toFixed(1)}B`,
      profitMargin: `${marginsVal}%`,
      revenueGrowth: `${growthVal}%`
    },
    news: [
      {
        headline: `${cleanName} launches new digital scaling division`,
        source: "MarketWatch",
        sentiment: "positive",
        summary: `The company announced an expansion of its operational footprint, targetting higher customer retention and modern digital client services.`
      },
      {
        headline: `Industry analysts update outlook on ${cleanName} stock value`,
        source: "Reuters",
        sentiment: "neutral",
        summary: `Wall Street firms adjust rating models, citing mixed margins in recent retail and service performance figures.`
      }
    ],
    competitors: [
      {
        name: "Global Enterprise Ltd",
        ticker: "GELT",
        marketCap: `$${(parseFloat(marketCapVal) * 1.2).toFixed(1)}B`,
        peRatio: (parseFloat(peRatioVal) * 0.9).toFixed(1),
        revenueGrowth: "8.2%",
        strength: "Extensive distribution and brand footprint"
      },
      {
        name: "Standard Solutions Inc",
        ticker: "SSIN",
        marketCap: `$${(parseFloat(marketCapVal) * 0.8).toFixed(1)}B`,
        peRatio: (parseFloat(peRatioVal) * 1.1).toFixed(1),
        revenueGrowth: "5.5%",
        strength: "Highly efficient developer and consultant core"
      }
    ],
    swot: {
      strengths: [
        "Agile management team and quick adaptation to digital trends",
        "Consistent positive cash flow operations",
        "Niche product lines with low competitor overlap"
      ],
      weaknesses: [
        "Limited scale compared to mega-cap conglomerates",
        "Relatively high customer acquisition costs",
        "Geographic concentration of key warehouses and service hubs"
      ],
      opportunities: [
        "Unlocking international sales markets via strategic mergers",
        "Leveraging generative AI to optimize support and data collection workflows",
        "Expansion of high-margin recurring software-as-a-service lines"
      ],
      risks: [
        "Intense pricing friction from larger industry consolidators",
        "Potential supply chain logistics blockages",
        "Talent migration to higher-paying tech conglomerates"
      ]
    },
    score: {
      financialHealth: scoreFinancial,
      growth: scoreGrowth,
      leadership: scoreLeadership,
      competitiveAdvantage: scoreAdvantage,
      risk: scoreRisk,
      newsSentiment: scoreSentiment,
      overall: scoreOverall
    },
    recommendation: recommendation,
    confidence: confidence,
    summary: `${cleanName} exhibits a standard mid-cap financial profile with stable operating cash flow. While the company faces competitive friction and has modest growth rates, its balance sheet health and digital pivot plans support its long-term viability.`,
    strengths: [
      "Stable cash reserves and low direct debt leverage.",
      "High customer retention within its core regional market segment."
    ],
    weaknesses: [
      "Dependence on a single service line for the majority of operating cash flow.",
      "Modest top-line expansion rate compared to sector leaders."
    ],
    risks: [
      "Vulnerability to inflationary pressure on manufacturing and shipping costs.",
      "Regulatory compliance changes in international delivery sectors."
    ],
    thesis: `${cleanName} is in a transition phase, scaling its digital platform to expand its addressable market and improve customer margins. If successful, this shift can lead to double-digit growth and multiple expansion.\n\nHowever, in the near-term, macroeconomic headwinds and competitive pressure will likely cap profitability. The company's high customer acquisition cost remains a barrier to rapid scaling. A conservative approach is warranted, monitoring execution over the next two quarters before initiating a major investment position.`,
    finalVerdict: isInvest 
      ? `We recommend ${cleanName} as an INVEST. The company is cheap relative to its growth prospects, and its solid balance sheet provides a defensive foundation during market volatility.`
      : `We recommend a PASS on ${cleanName}. The valuation is full relative to its current low-single-digit growth and high capital expenditure requirements.`
  };
}
