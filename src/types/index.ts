export type AnalysisType =
  | "full-stock-breakdown"
  | "financial-statement-deep-dive"
  | "valuation-assessment"
  | "industry-competitive-analysis"
  | "risk-scenario-mapping"
  | "technical-structure-evaluation"
  | "complete-stock-analysis"
  | "etf-regression-analysis";

export interface AnalysisPrompt {
  id: AnalysisType;
  title: string;
  shortTitle: string;
  description: string;
  icon: string;
  color: string;
  prompt: string;
  fields: PromptField[];
}

export interface PromptField {
  id: string;
  label: string;
  placeholder: string;
  type: "text" | "textarea";
  required: boolean;
}

export interface Analysis {
  id: string;
  type: AnalysisType;
  title: string;
  ticker: string;
  inputs: Record<string, string>;
  result: string;
  createdAt: string;
}

export interface AnalysisRequest {
  type: AnalysisType;
  ticker: string;
  inputs: Record<string, string>;
}

export interface AIConfig {
  provider: "openai" | "anthropic";
  model: string;
}

export interface ETFScreenerRequest {
  ticker: string;
  timeframe: "3m" | "6m" | "1y" | "2y";
  additionalContext?: string;
}

export interface ETFScreenerResult {
  id: string;
  ticker: string;
  name: string;
  signal: import("@/lib/regression").ETFSignal | null;
  aiAnalysis: string;
  computedRegression: import("@/lib/regression").RegressionResult | null;
  pricesUsed: number[];
  dates: string[];
  currentPrice: number;
  createdAt: string;
}
