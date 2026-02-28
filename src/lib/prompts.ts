import { AnalysisPrompt } from "@/types";

export const analysisPrompts: AnalysisPrompt[] = [
  {
    id: "full-stock-breakdown",
    title: "Full Stock Breakdown",
    shortTitle: "Stock Breakdown",
    description:
      "Comprehensive equity research analysis covering business model, revenue drivers, competitive position, financial performance, and risk factors.",
    icon: "BarChart3",
    color: "from-navy-700 to-navy-900",
    prompt: `Act as a senior equity research analyst. Analyze the stock {ticker} and provide a structured breakdown including business model, revenue drivers, competitive position, recent financial performance, and major risk factors. Present the analysis clearly and logically.

{additional_context}`,
    fields: [
      {
        id: "ticker",
        label: "Stock Ticker",
        placeholder: "e.g., AAPL, MSFT, GOOGL",
        type: "text",
        required: true,
      },
      {
        id: "additional_context",
        label: "Additional Context (optional)",
        placeholder:
          "Any specific areas of focus or additional information...",
        type: "textarea",
        required: false,
      },
    ],
  },
  {
    id: "financial-statement-deep-dive",
    title: "Financial Statement Deep Dive",
    shortTitle: "Financial Deep Dive",
    description:
      "In-depth analysis of income statement, balance sheet, and cash flow to identify growth trends, profit margins, debt levels, and financial red flags.",
    icon: "FileSpreadsheet",
    color: "from-gold-500 to-gold-700",
    prompt: `Analyze the latest income statement, balance sheet, and cash flow statement of {company_name} (ticker: {ticker}). Identify growth trends, profit margins, debt levels, cash generation strength, and financial red flags.

{financial_data}`,
    fields: [
      {
        id: "ticker",
        label: "Stock Ticker",
        placeholder: "e.g., AAPL, MSFT, GOOGL",
        type: "text",
        required: true,
      },
      {
        id: "company_name",
        label: "Company Name",
        placeholder: "e.g., Apple Inc.",
        type: "text",
        required: true,
      },
      {
        id: "financial_data",
        label: "Financial Data (optional)",
        placeholder:
          "Paste financial data here (income statement, balance sheet, cash flow)...",
        type: "textarea",
        required: false,
      },
    ],
  },
  {
    id: "valuation-assessment",
    title: "Valuation Assessment",
    shortTitle: "Valuation",
    description:
      "Evaluate current valuation using P/E, P/B, EV/EBITDA, DCF analysis, and peer comparison to determine if the stock is overvalued, fairly valued, or undervalued.",
    icon: "Scale",
    color: "from-emerald-600 to-emerald-800",
    prompt: `Act as a seasoned valuation analyst. Evaluate the current valuation of {ticker} using the following methodologies:

1. Price-to-Earnings (P/E) ratio analysis
2. Price-to-Book (P/B) ratio analysis
3. EV/EBITDA multiple analysis
4. Discounted Cash Flow (DCF) analysis
5. Peer comparison and relative valuation

Compare with industry peers and determine if the stock is overvalued, fairly valued, or undervalued. Provide a fair value estimate and price target.

{additional_context}`,
    fields: [
      {
        id: "ticker",
        label: "Stock Ticker",
        placeholder: "e.g., AAPL, MSFT, GOOGL",
        type: "text",
        required: true,
      },
      {
        id: "additional_context",
        label: "Additional Context (optional)",
        placeholder:
          "Current market price, specific valuation concerns, peer companies to compare...",
        type: "textarea",
        required: false,
      },
    ],
  },
  {
    id: "industry-competitive-analysis",
    title: "Industry & Competitive Analysis",
    shortTitle: "Industry Analysis",
    description:
      "Analyze the industry landscape, competitive positioning, market size, growth rate, key competitors, market share, barriers to entry, and competitive moat.",
    icon: "Building2",
    color: "from-blue-600 to-blue-800",
    prompt: `Act as an industry research specialist. Analyze the industry landscape and competitive positioning of {ticker}.

Provide a detailed assessment of:
1. Total addressable market (TAM) and market size
2. Industry growth rate and trends
3. Key competitors and market share analysis
4. Barriers to entry
5. Competitive advantages and economic moat
6. Porter's Five Forces analysis
7. Industry lifecycle stage
8. Regulatory environment

{additional_context}`,
    fields: [
      {
        id: "ticker",
        label: "Stock Ticker",
        placeholder: "e.g., AAPL, MSFT, GOOGL",
        type: "text",
        required: true,
      },
      {
        id: "additional_context",
        label: "Additional Context (optional)",
        placeholder:
          "Specific competitors to focus on, industry trends of interest...",
        type: "textarea",
        required: false,
      },
    ],
  },
  {
    id: "risk-scenario-mapping",
    title: "Risk Scenario Mapping",
    shortTitle: "Risk Mapping",
    description:
      "Map potential risk scenarios including macroeconomic, regulatory, competitive, operational, and financial risks with probability and impact assessments.",
    icon: "ShieldAlert",
    color: "from-red-600 to-red-800",
    prompt: `Act as a risk assessment specialist. Map out potential risk scenarios for {ticker} including:

1. Macroeconomic risks (recession, interest rates, inflation)
2. Regulatory and legal risks
3. Competitive threats and disruption risks
4. Operational risks (supply chain, management, execution)
5. Financial risks (leverage, liquidity, currency)
6. Technology and obsolescence risks
7. ESG and reputational risks

For each risk:
- Assess probability (Low / Medium / High)
- Estimate potential impact on stock price
- Suggest mitigation factors
- Provide a risk-adjusted outlook

{additional_context}`,
    fields: [
      {
        id: "ticker",
        label: "Stock Ticker",
        placeholder: "e.g., AAPL, MSFT, GOOGL",
        type: "text",
        required: true,
      },
      {
        id: "additional_context",
        label: "Additional Context (optional)",
        placeholder: "Specific risks you're concerned about, recent events...",
        type: "textarea",
        required: false,
      },
    ],
  },
  {
    id: "technical-structure-evaluation",
    title: "Technical Structure Evaluation",
    shortTitle: "Technical Analysis",
    description:
      "Evaluate chart structure, support/resistance levels, trend lines, moving averages, volume patterns, and momentum indicators.",
    icon: "TrendingUp",
    color: "from-violet-600 to-violet-800",
    prompt: `Act as a professional technical analyst. Evaluate the technical chart structure of {ticker}.

Analyze and provide insights on:
1. Key support and resistance levels
2. Trend analysis (primary, secondary, short-term trends)
3. Moving averages (50-day, 100-day, 200-day SMA/EMA)
4. Volume patterns and accumulation/distribution
5. Momentum indicators (RSI, MACD, Stochastic)
6. Chart patterns (head & shoulders, flags, triangles, etc.)
7. Fibonacci retracement levels
8. Overall technical outlook (bullish, bearish, neutral)

Provide specific price levels and a technical price target.

{additional_context}`,
    fields: [
      {
        id: "ticker",
        label: "Stock Ticker",
        placeholder: "e.g., AAPL, MSFT, GOOGL",
        type: "text",
        required: true,
      },
      {
        id: "additional_context",
        label: "Additional Context (optional)",
        placeholder:
          "Timeframe preference, specific indicators of interest, recent price action...",
        type: "textarea",
        required: false,
      },
    ],
  },
  {
    id: "complete-stock-analysis",
    title: "Complete Stock Analysis",
    shortTitle: "Complete Analysis",
    description:
      "Comprehensive analysis combining fundamentals, technicals, valuation, risk evaluation, and investment thesis with a clear buy/hold/sell recommendation.",
    icon: "Gem",
    color: "from-gold-500 to-navy-800",
    prompt: `Act as a world-class investment analyst. Provide a comprehensive, institutional-grade analysis of {ticker} combining all aspects of equity research.

Structure your analysis as follows:

## Executive Summary
Brief overview and investment recommendation

## 1. Business Overview
Business model, revenue streams, competitive position

## 2. Financial Analysis
Revenue growth, profitability, balance sheet strength, cash flows

## 3. Valuation Assessment
Multiple-based and DCF valuation, fair value estimate

## 4. Industry & Competitive Position
Market dynamics, competitive moat, market share

## 5. Technical Analysis
Chart structure, key levels, momentum

## 6. Risk Assessment
Key risks and mitigating factors

## 7. Investment Thesis
Bull case, base case, bear case with price targets

## Final Recommendation
Clear Buy / Hold / Sell recommendation with conviction level and timeframe

{additional_context}`,
    fields: [
      {
        id: "ticker",
        label: "Stock Ticker",
        placeholder: "e.g., AAPL, MSFT, GOOGL",
        type: "text",
        required: true,
      },
      {
        id: "additional_context",
        label: "Additional Context (optional)",
        placeholder:
          "Investment timeframe, portfolio context, specific concerns...",
        type: "textarea",
        required: false,
      },
    ],
  },
];

export const etfRegressionPrompt = `Act as a quantitative ETF analyst specializing in linear regression-based analysis. Perform a full linear regression analysis on the ETF "{ticker}" combining both fundamental and technical analysis to produce a clear BUY or SELL signal.

{computed_data}

Structure your analysis as follows:

## Signal: [BUY / SELL / HOLD]

## 1. Linear Regression Analysis
- Analyze the price trend using linear regression
- Interpret the regression slope (positive = uptrend, negative = downtrend)
- Evaluate R-squared (goodness of fit — how reliable is the trend?)
- Identify where current price sits relative to the regression line (above = potentially overextended, below = potential value)
- Regression channel analysis — is price near upper band (overbought) or lower band (oversold)?
- 30-day price projection based on the regression model

## 2. Technical Analysis
- Moving Average alignment (20-day, 50-day, 200-day SMA)
- Golden Cross / Death Cross signals
- RSI (Relative Strength Index) — overbought (>70) or oversold (<30)?
- Price momentum (rate of change)
- Volume trends if available
- Key support and resistance levels

## 3. Fundamental ETF Analysis
- Expense ratio assessment (low-cost = favorable)
- Assets Under Management (AUM) and liquidity
- Top holdings concentration risk
- Sector/geographic allocation analysis
- Tracking error relative to benchmark
- Dividend yield and distribution history
- Fund flow trends (inflows vs outflows)

## 4. Combined Regression + Fundamental + Technical Score
Create a scoring matrix:
| Factor | Signal | Weight | Score |
|--------|--------|--------|-------|
| Regression Trend | ... | 30% | ... |
| Price vs Regression | ... | 15% | ... |
| Moving Averages | ... | 15% | ... |
| RSI | ... | 10% | ... |
| Momentum | ... | 10% | ... |
| Fundamentals | ... | 20% | ... |
| **Total** | | **100%** | **...** |

## 5. Risk Assessment
- Downside risk from regression channel
- Maximum drawdown scenarios
- Correlation with broader market
- Sector concentration risk

## 6. Final Recommendation
- **Signal**: Clear BUY / SELL / HOLD
- **Confidence Level**: High / Medium / Low
- **Entry Price**: Optimal entry based on regression support
- **Target Price**: Based on regression projection
- **Stop Loss**: Based on regression channel lower band
- **Timeframe**: Short-term (1-3 months) and medium-term (6-12 months)

{additional_context}`;

export function getPrompt(id: string): AnalysisPrompt | undefined {
  return analysisPrompts.find((p) => p.id === id);
}

export function buildPrompt(
  prompt: AnalysisPrompt,
  inputs: Record<string, string>
): string {
  let result = prompt.prompt;
  for (const [key, value] of Object.entries(inputs)) {
    result = result.replace(new RegExp(`\\{${key}\\}`, "g"), value || "");
  }
  // Clean up any remaining unfilled placeholders
  result = result.replace(/\{[^}]+\}/g, "").trim();
  return result;
}
