"use client";

import { useState } from "react";
import Header from "@/components/Header";
import RegressionChart from "@/components/RegressionChart";
import {
  SignalBadge,
  TrendBadge,
  ConfidenceMeter,
} from "@/components/SignalBadge";
import ReactMarkdown from "react-markdown";
import {
  Search,
  Loader2,
  Sparkles,
  LineChart,
  ArrowLeft,
  TrendingUp,
  BarChart3,
  Shield,
  Calculator,
  Download,
  Copy,
  Check,
  Info,
} from "lucide-react";
import { ETFScreenerResult } from "@/types";
import { ETFSignal, RegressionResult } from "@/lib/regression";

// Popular ETFs for quick selection
const popularETFs = [
  { ticker: "SPY", name: "S&P 500" },
  { ticker: "QQQ", name: "Nasdaq 100" },
  { ticker: "IWM", name: "Russell 2000" },
  { ticker: "VTI", name: "Total US Market" },
  { ticker: "VOO", name: "Vanguard S&P 500" },
  { ticker: "DIA", name: "Dow Jones" },
  { ticker: "EEM", name: "Emerging Markets" },
  { ticker: "GLD", name: "Gold" },
  { ticker: "TLT", name: "20+ Year Treasury" },
  { ticker: "XLK", name: "Technology" },
  { ticker: "XLF", name: "Financials" },
  { ticker: "XLE", name: "Energy" },
  { ticker: "ARKK", name: "Innovation" },
  { ticker: "VNQ", name: "Real Estate" },
  { ticker: "SCHD", name: "Dividend Growth" },
];

type View = "form" | "loading" | "result";

export default function ETFScreenerPage() {
  const [view, setView] = useState<View>("form");
  const [ticker, setTicker] = useState("");
  const [timeframe, setTimeframe] = useState<"3m" | "6m" | "1y" | "2y">("1y");
  const [priceData, setPriceData] = useState("");
  const [additionalContext, setAdditionalContext] = useState("");
  const [result, setResult] = useState<ETFScreenerResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticker.trim()) return;

    setView("loading");
    setError(null);

    try {
      const response = await fetch("/api/etf-screener", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ticker: ticker.toUpperCase().trim(),
          timeframe,
          priceData: priceData.trim() || undefined,
          additionalContext: additionalContext.trim() || undefined,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Analysis failed");
      }

      const data: ETFScreenerResult = await response.json();
      setResult(data);
      setView("result");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setView("form");
    }
  };

  const handleQuickSelect = (etfTicker: string) => {
    setTicker(etfTicker);
  };

  const handleCopy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result.aiAnalysis);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!result) return;
    const blob = new Blob([result.aiAnalysis], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${result.ticker}-etf-regression-${new Date().toISOString().split("T")[0]}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setView("form");
    setResult(null);
    setTicker("");
    setPriceData("");
    setAdditionalContext("");
  };

  return (
    <div className="min-h-screen bg-cream-100">
      <Header />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Form View */}
        {view === "form" && (
          <>
            {/* Hero Banner */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-navy-700 via-navy-800 to-navy-900 p-8 mb-8 shadow-elevated">
              <div className="absolute top-0 right-0 w-72 h-72 bg-terra-400/10 rounded-full -translate-y-1/3 translate-x-1/4" />
              <div className="absolute bottom-0 left-0 w-56 h-56 bg-sage-300/10 rounded-full translate-y-1/2 -translate-x-1/4" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <LineChart className="w-5 h-5 text-terra-300" />
                  <span className="text-xs font-medium text-terra-300 uppercase tracking-wider">
                    Linear Regression Screener
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                  ETF Regression Analysis
                </h1>
                <p className="text-navy-200 max-w-xl text-sm leading-relaxed">
                  Full linear regression analysis combining fundamental and
                  technical analysis to generate data-driven BUY/SELL signals for
                  any ETF. Powered by quantitative regression modeling and AI
                  interpretation.
                </p>
              </div>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-danger-500/10 border border-danger-400/30 rounded-xl text-danger-500 text-sm">
                {error}
              </div>
            )}

            {/* Quick Select */}
            <div className="mb-6">
              <h2 className="text-sm font-semibold text-navy-600 mb-3">
                Popular ETFs
              </h2>
              <div className="flex flex-wrap gap-2">
                {popularETFs.map((etf) => (
                  <button
                    key={etf.ticker}
                    onClick={() => handleQuickSelect(etf.ticker)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
                      ticker === etf.ticker
                        ? "bg-terra-400/10 border-terra-400/40 text-terra-600"
                        : "bg-white border-cream-200 text-navy-500 hover:border-terra-400/30 hover:text-terra-500"
                    }`}
                  >
                    <span className="font-bold">{etf.ticker}</span>
                    <span className="text-navy-300 ml-1">{etf.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main input */}
                <div className="lg:col-span-2 space-y-5">
                  <div className="card p-6">
                    <h3 className="text-base font-semibold text-navy-700 mb-4 flex items-center gap-2">
                      <Search className="w-4 h-4 text-terra-400" />
                      ETF Details
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-navy-600 mb-1.5">
                          ETF Ticker <span className="text-terra-400">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="e.g., SPY, QQQ, VTI"
                          className="input-field text-lg font-semibold uppercase"
                          value={ticker}
                          onChange={(e) =>
                            setTicker(e.target.value.toUpperCase())
                          }
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-navy-600 mb-1.5">
                          Timeframe
                        </label>
                        <div className="grid grid-cols-4 gap-2">
                          {(
                            [
                              { value: "3m", label: "3 Months" },
                              { value: "6m", label: "6 Months" },
                              { value: "1y", label: "1 Year" },
                              { value: "2y", label: "2 Years" },
                            ] as const
                          ).map((tf) => (
                            <button
                              key={tf.value}
                              type="button"
                              onClick={() => setTimeframe(tf.value)}
                              className={`py-2.5 px-3 rounded-xl text-sm font-medium transition-all border ${
                                timeframe === tf.value
                                  ? "bg-navy-700 text-white border-navy-700"
                                  : "bg-white text-navy-500 border-cream-300 hover:border-navy-400"
                              }`}
                            >
                              {tf.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Price Data Input */}
                  <div className="card p-6">
                    <h3 className="text-base font-semibold text-navy-700 mb-1 flex items-center gap-2">
                      <Calculator className="w-4 h-4 text-terra-400" />
                      Historical Price Data (Optional)
                    </h3>
                    <p className="text-xs text-navy-400 mb-4">
                      Paste closing prices to run local regression computation.
                      Comma or newline separated. If omitted, AI will analyze
                      based on its knowledge.
                    </p>
                    <textarea
                      rows={6}
                      placeholder="e.g., 450.23, 452.10, 448.95, 455.30, 460.15, ...&#10;&#10;Paste daily/weekly closing prices (newest last)"
                      className="textarea-field font-mono text-sm"
                      value={priceData}
                      onChange={(e) => setPriceData(e.target.value)}
                    />
                  </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-5">
                  <div className="card p-6">
                    <h3 className="text-base font-semibold text-navy-700 mb-4 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-terra-400" />
                      Analysis Scope
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-cream-100 rounded-xl">
                        <LineChart className="w-5 h-5 text-navy-500 shrink-0" />
                        <div>
                          <p className="text-xs font-semibold text-navy-700">
                            Linear Regression
                          </p>
                          <p className="text-[10px] text-navy-400">
                            OLS regression, R&sup2;, channels, projections
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-cream-100 rounded-xl">
                        <TrendingUp className="w-5 h-5 text-terra-400 shrink-0" />
                        <div>
                          <p className="text-xs font-semibold text-navy-700">
                            Technical Analysis
                          </p>
                          <p className="text-[10px] text-navy-400">
                            SMA, RSI, MACD, momentum, support/resistance
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-cream-100 rounded-xl">
                        <BarChart3 className="w-5 h-5 text-sage-400 shrink-0" />
                        <div>
                          <p className="text-xs font-semibold text-navy-700">
                            Fundamental Analysis
                          </p>
                          <p className="text-[10px] text-navy-400">
                            Expense ratio, AUM, holdings, sector allocation
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-cream-100 rounded-xl">
                        <Shield className="w-5 h-5 text-navy-400 shrink-0" />
                        <div>
                          <p className="text-xs font-semibold text-navy-700">
                            Risk Assessment
                          </p>
                          <p className="text-[10px] text-navy-400">
                            Drawdown, correlation, channel risk
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Additional context */}
                  <div className="card p-6">
                    <label className="block text-sm font-medium text-navy-600 mb-1.5">
                      Additional Notes (optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Any specific focus areas..."
                      className="textarea-field text-sm"
                      value={additionalContext}
                      onChange={(e) => setAdditionalContext(e.target.value)}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={!ticker.trim()}
                    className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed text-base py-4"
                  >
                    <Sparkles className="w-5 h-5 mr-2" />
                    Run Regression Analysis
                  </button>
                </div>
              </div>
            </form>
          </>
        )}

        {/* Loading View */}
        {view === "loading" && (
          <div className="max-w-2xl mx-auto">
            <div className="card p-8 text-center">
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-4 border-cream-200" />
                  <div className="absolute inset-0 w-16 h-16 rounded-full border-4 border-terra-400 border-t-transparent animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <LineChart className="w-6 h-6 text-terra-400 animate-pulse-terra" />
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-navy-700 mb-2">
                Running Regression on {ticker}...
              </h3>
              <p className="text-sm text-navy-400 mb-2">
                Computing linear regression, technical indicators, and
                fundamental analysis.
              </p>
              <div className="flex justify-center gap-6 mb-8">
                <span className="badge-terra">Regression</span>
                <span className="badge-navy">Technicals</span>
                <span className="badge-sage">Fundamentals</span>
              </div>
              <div className="space-y-3 text-left">
                <div className="shimmer h-4 rounded-lg w-full" />
                <div className="shimmer h-4 rounded-lg w-5/6" />
                <div className="shimmer h-4 rounded-lg w-4/6" />
                <div className="shimmer h-10 rounded-lg w-full mt-4" />
                <div className="shimmer h-4 rounded-lg w-full" />
                <div className="shimmer h-4 rounded-lg w-3/4" />
              </div>
            </div>
          </div>
        )}

        {/* Result View */}
        {view === "result" && result && (
          <>
            <button
              onClick={() => setView("form")}
              className="flex items-center gap-2 text-sm text-navy-400 hover:text-terra-400 transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to screener
            </button>

            {/* Signal Header */}
            <div className="card p-6 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-2xl font-bold text-navy-700">
                      {result.ticker}
                    </h1>
                    {result.signal && (
                      <SignalBadge signal={result.signal.overall} size="lg" />
                    )}
                  </div>
                  <p className="text-sm text-navy-400">
                    ETF Linear Regression Analysis
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopy}
                    className="btn-secondary !px-3 !py-2 text-sm"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-sage-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    onClick={handleDownload}
                    className="btn-secondary !px-3 !py-2 text-sm"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <button onClick={handleReset} className="btn-primary text-sm">
                    New Screener
                  </button>
                </div>
              </div>
            </div>

            {/* Signal Cards */}
            {result.signal && (
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
                <div className="card p-4">
                  <p className="text-[10px] uppercase tracking-wider text-navy-400 mb-2">
                    Regression Signal
                  </p>
                  <TrendBadge
                    signal={result.signal.regressionSignal}
                    label="Regression"
                  />
                </div>
                <div className="card p-4">
                  <p className="text-[10px] uppercase tracking-wider text-navy-400 mb-2">
                    Technical Signal
                  </p>
                  <TrendBadge
                    signal={result.signal.technicalSignal}
                    label="Technicals"
                  />
                </div>
                <div className="card p-4">
                  <p className="text-[10px] uppercase tracking-wider text-navy-400 mb-2">
                    Fundamental Signal
                  </p>
                  <TrendBadge
                    signal={result.signal.fundamentalSignal}
                    label="Fundamentals"
                  />
                </div>
                <div className="card p-4">
                  <ConfidenceMeter value={result.signal.confidence} />
                </div>
              </div>
            )}

            {/* Regression stats */}
            {result.signal && (
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
                <div className="card p-3 text-center">
                  <p className="text-[10px] uppercase tracking-wider text-navy-400 mb-1">
                    R-Squared
                  </p>
                  <p className="text-lg font-bold text-navy-700">
                    {(result.signal.details.rSquared * 100).toFixed(1)}%
                  </p>
                </div>
                <div className="card p-3 text-center">
                  <p className="text-[10px] uppercase tracking-wider text-navy-400 mb-1">
                    RSI
                  </p>
                  <p
                    className={`text-lg font-bold ${
                      result.signal.details.rsi > 70
                        ? "text-danger-500"
                        : result.signal.details.rsi < 30
                          ? "text-sage-500"
                          : "text-navy-700"
                    }`}
                  >
                    {result.signal.details.rsi.toFixed(1)}
                  </p>
                </div>
                <div className="card p-3 text-center">
                  <p className="text-[10px] uppercase tracking-wider text-navy-400 mb-1">
                    Momentum
                  </p>
                  <p
                    className={`text-lg font-bold ${
                      result.signal.details.momentum > 0
                        ? "text-sage-500"
                        : "text-danger-500"
                    }`}
                  >
                    {result.signal.details.momentum > 0 ? "+" : ""}
                    {result.signal.details.momentum.toFixed(2)}%
                  </p>
                </div>
                <div className="card p-3 text-center">
                  <p className="text-[10px] uppercase tracking-wider text-navy-400 mb-1">
                    Price vs Regression
                  </p>
                  <p className="text-lg font-bold text-navy-700 capitalize">
                    {result.signal.details.priceVsRegression}
                  </p>
                </div>
                <div className="card p-3 text-center">
                  <p className="text-[10px] uppercase tracking-wider text-navy-400 mb-1">
                    Channel Position
                  </p>
                  <p className="text-lg font-bold text-navy-700 capitalize">
                    {result.signal.details.channelPosition}
                  </p>
                </div>
              </div>
            )}

            {/* Regression Chart */}
            {result.computedRegression &&
              result.pricesUsed.length > 1 && (
                <div className="mb-6">
                  <RegressionChart
                    prices={result.pricesUsed}
                    regression={result.computedRegression}
                    ticker={result.ticker}
                  />
                </div>
              )}

            {/* AI Analysis */}
            <div className="card p-8">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-terra-400" />
                <h2 className="text-lg font-semibold text-navy-700">
                  AI Analysis Report
                </h2>
              </div>
              <div className="markdown-content">
                <ReactMarkdown>{result.aiAnalysis}</ReactMarkdown>
              </div>
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-cream-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gradient-to-br from-terra-400 to-terra-600 rounded-md flex items-center justify-center">
                <TrendingUp className="w-3 h-3 text-white" />
              </div>
              <span className="text-sm font-semibold text-navy-700">MARA</span>
            </div>
            <p className="text-xs text-navy-400">
              AI-generated analysis is for informational purposes only. Not
              financial advice.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
