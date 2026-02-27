"use client";

import { useState } from "react";
import Header from "@/components/Header";
import AnalysisCard from "@/components/AnalysisCard";
import AnalysisForm from "@/components/AnalysisForm";
import AnalysisResult from "@/components/AnalysisResult";
import LoadingState from "@/components/LoadingState";
import { analysisPrompts } from "@/lib/prompts";
import { AnalysisPrompt, AnalysisRequest, Analysis } from "@/types";
import { TrendingUp, Sparkles } from "lucide-react";

type View = "grid" | "form" | "loading" | "result";

export default function Home() {
  const [view, setView] = useState<View>("grid");
  const [selectedPrompt, setSelectedPrompt] = useState<AnalysisPrompt | null>(
    null
  );
  const [currentAnalysis, setCurrentAnalysis] = useState<Analysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingTicker, setLoadingTicker] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSelectPrompt = (prompt: AnalysisPrompt) => {
    setSelectedPrompt(prompt);
    setView("form");
    setError(null);
  };

  const handleSubmit = async (request: AnalysisRequest) => {
    setIsLoading(true);
    setLoadingTicker(request.ticker);
    setView("loading");
    setError(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Analysis failed");
      }

      const analysis: Analysis = await response.json();
      setCurrentAnalysis(analysis);
      setView("result");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
      setView("form");
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    if (view === "form") {
      setView("grid");
      setSelectedPrompt(null);
    } else if (view === "result") {
      setView("grid");
      setSelectedPrompt(null);
      setCurrentAnalysis(null);
    }
  };

  const handleNewAnalysis = () => {
    setView("grid");
    setSelectedPrompt(null);
    setCurrentAnalysis(null);
  };

  return (
    <div className="min-h-screen bg-cream-100">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Grid View */}
        {view === "grid" && (
          <>
            {/* Hero Section */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-terra-400 to-terra-600 rounded-xl">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-navy-700">
                    Stock Analysis
                  </h1>
                  <p className="text-sm text-navy-400">
                    AI-powered equity research at your fingertips
                  </p>
                </div>
              </div>
              <p className="text-navy-500 max-w-2xl mt-2">
                Select an analysis type below to get started. Our AI will
                generate comprehensive, institutional-grade insights for any
                stock, ETF, or equity.
              </p>
            </div>

            {/* Featured Analysis */}
            <div className="mb-8">
              <button
                onClick={() =>
                  handleSelectPrompt(
                    analysisPrompts.find(
                      (p) => p.id === "complete-stock-analysis"
                    )!
                  )
                }
                className="w-full group"
              >
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-navy-700 via-navy-800 to-navy-900 p-8 shadow-elevated hover:shadow-lg transition-all">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-terra-400/10 rounded-full -translate-y-1/2 translate-x-1/4"></div>
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-sage-300/10 rounded-full translate-y-1/2 -translate-x-1/4"></div>
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="text-left">
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-5 h-5 text-terra-300" />
                        <span className="text-xs font-medium text-terra-300 uppercase tracking-wider">
                          Recommended
                        </span>
                      </div>
                      <h2 className="text-2xl font-bold text-white mb-2">
                        Complete Stock Analysis
                      </h2>
                      <p className="text-navy-200 max-w-lg text-sm">
                        Get a full institutional-grade analysis combining
                        fundamentals, technicals, valuation, risk assessment, and
                        a clear buy/hold/sell recommendation.
                      </p>
                    </div>
                    <div className="hidden sm:flex items-center justify-center w-20 h-20 bg-white/10 rounded-2xl backdrop-blur-sm group-hover:bg-terra-400/20 transition-colors">
                      <TrendingUp className="w-10 h-10 text-terra-300" />
                    </div>
                  </div>
                </div>
              </button>
            </div>

            {/* Analysis Types Grid */}
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-navy-700 mb-1">
                Analysis Types
              </h2>
              <p className="text-sm text-navy-400">
                Choose a specific analysis focus
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {analysisPrompts
                .filter((p) => p.id !== "complete-stock-analysis")
                .map((prompt) => (
                  <AnalysisCard
                    key={prompt.id}
                    prompt={prompt}
                    onClick={() => handleSelectPrompt(prompt)}
                  />
                ))}
            </div>
          </>
        )}

        {/* Form View */}
        {view === "form" && selectedPrompt && (
          <>
            {error && (
              <div className="max-w-2xl mx-auto mb-4 p-4 bg-danger-500/10 border border-danger-400/30 rounded-xl text-danger-500 text-sm">
                {error}
              </div>
            )}
            <AnalysisForm
              prompt={selectedPrompt}
              onSubmit={handleSubmit}
              onBack={handleBack}
              isLoading={isLoading}
            />
          </>
        )}

        {/* Loading View */}
        {view === "loading" && <LoadingState ticker={loadingTicker} />}

        {/* Result View */}
        {view === "result" && currentAnalysis && (
          <AnalysisResult
            analysis={currentAnalysis}
            onBack={handleBack}
            onNew={handleNewAnalysis}
          />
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
