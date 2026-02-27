"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import HistoryCard from "@/components/HistoryCard";
import AnalysisResult from "@/components/AnalysisResult";
import EmptyState from "@/components/EmptyState";
import { Analysis } from "@/types";
import { History, Search, Loader2 } from "lucide-react";

export default function HistoryPage() {
  const router = useRouter();
  const [analyses, setAnalyses] = useState<Analysis[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedAnalysis, setSelectedAnalysis] = useState<Analysis | null>(
    null
  );

  const fetchAnalyses = async () => {
    try {
      const response = await fetch("/api/analyses");
      if (response.ok) {
        const data = await response.json();
        setAnalyses(data);
      }
    } catch {
      console.error("Failed to fetch analyses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalyses();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/analyses?id=${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        setAnalyses(analyses.filter((a) => a.id !== id));
      }
    } catch {
      console.error("Failed to delete analysis");
    }
  };

  const filteredAnalyses = analyses.filter(
    (a) =>
      a.ticker.toLowerCase().includes(search.toLowerCase()) ||
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.type.toLowerCase().includes(search.toLowerCase())
  );

  if (selectedAnalysis) {
    return (
      <div className="min-h-screen bg-cream-100">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <AnalysisResult
            analysis={selectedAnalysis}
            onBack={() => setSelectedAnalysis(null)}
            onNew={() => router.push("/")}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-100">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center justify-center w-10 h-10 bg-navy-700/10 rounded-xl">
            <History className="w-5 h-5 text-navy-700" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-navy-700">
              Analysis History
            </h1>
            <p className="text-sm text-navy-400">
              {analyses.length} analysis{analyses.length !== 1 ? "es" : ""}{" "}
              saved
            </p>
          </div>
        </div>

        {/* Search */}
        {analyses.length > 0 && (
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-300" />
            <input
              type="text"
              placeholder="Search by ticker, type, or title..."
              className="input-field !pl-11"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        )}

        {/* List */}
        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="w-6 h-6 text-terra-400 animate-spin" />
          </div>
        ) : analyses.length === 0 ? (
          <EmptyState
            title="No analyses yet"
            description="Run your first stock analysis to see it appear here."
            action={{
              label: "Start Analysis",
              onClick: () => router.push("/"),
            }}
          />
        ) : filteredAnalyses.length === 0 ? (
          <EmptyState
            title="No results found"
            description={`No analyses matching "${search}"`}
          />
        ) : (
          <div className="space-y-3">
            {filteredAnalyses.map((analysis) => (
              <HistoryCard
                key={analysis.id}
                analysis={analysis}
                onView={() => setSelectedAnalysis(analysis)}
                onDelete={() => handleDelete(analysis.id)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
