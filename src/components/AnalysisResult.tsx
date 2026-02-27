"use client";

import {
  ArrowLeft,
  Download,
  Copy,
  Check,
  Clock,
  Tag,
  BarChart3,
  FileSpreadsheet,
  Scale,
  Building2,
  ShieldAlert,
  TrendingUp,
  Gem,
} from "lucide-react";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Analysis } from "@/types";
import { analysisPrompts } from "@/lib/prompts";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BarChart3,
  FileSpreadsheet,
  Scale,
  Building2,
  ShieldAlert,
  TrendingUp,
  Gem,
};

interface AnalysisResultProps {
  analysis: Analysis;
  onBack: () => void;
  onNew: () => void;
}

export default function AnalysisResult({
  analysis,
  onBack,
  onNew,
}: AnalysisResultProps) {
  const [copied, setCopied] = useState(false);
  const prompt = analysisPrompts.find((p) => p.id === analysis.type);
  const Icon = prompt ? iconMap[prompt.icon] || BarChart3 : BarChart3;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(analysis.result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([analysis.result], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${analysis.ticker}-${analysis.type}-${new Date(analysis.createdAt).toISOString().split("T")[0]}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const formattedDate = new Date(analysis.createdAt).toLocaleDateString(
    "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }
  );

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-navy-400 hover:text-terra-400 transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      {/* Result header */}
      <div className="card p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-12 h-12 bg-terra-400/10 rounded-xl">
              <Icon className="w-6 h-6 text-terra-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-navy-700">
                {analysis.ticker} — {prompt?.shortTitle || analysis.type}
              </h1>
              <div className="flex items-center gap-3 mt-1">
                <span className="flex items-center gap-1 text-xs text-navy-400">
                  <Clock className="w-3 h-3" />
                  {formattedDate}
                </span>
                <span className="flex items-center gap-1 text-xs text-sage-400">
                  <Tag className="w-3 h-3" />
                  {prompt?.shortTitle}
                </span>
              </div>
            </div>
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
            <button onClick={onNew} className="btn-primary text-sm">
              New Analysis
            </button>
          </div>
        </div>
      </div>

      {/* Result content */}
      <div className="card p-8">
        <div className="markdown-content">
          <ReactMarkdown>{analysis.result}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
