"use client";

import {
  Clock,
  Tag,
  Trash2,
  ExternalLink,
  BarChart3,
  FileSpreadsheet,
  Scale,
  Building2,
  ShieldAlert,
  TrendingUp,
  Gem,
} from "lucide-react";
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

interface HistoryCardProps {
  analysis: Analysis;
  onView: () => void;
  onDelete: () => void;
}

export default function HistoryCard({
  analysis,
  onView,
  onDelete,
}: HistoryCardProps) {
  const prompt = analysisPrompts.find((p) => p.id === analysis.type);
  const Icon = prompt ? iconMap[prompt.icon] || BarChart3 : BarChart3;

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

  const preview = analysis.result.slice(0, 200).replace(/[#*_]/g, "");

  return (
    <div className="card-hover p-5 group">
      <div className="flex items-start gap-4">
        <div className="flex items-center justify-center w-10 h-10 bg-terra-400/10 rounded-xl shrink-0">
          <Icon className="w-5 h-5 text-terra-400" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-base font-semibold text-navy-700 truncate">
              {analysis.ticker}
            </h3>
            <span className="badge-terra">{prompt?.shortTitle}</span>
          </div>
          <p className="text-sm text-navy-400 line-clamp-2 mb-2">
            {preview}...
          </p>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-xs text-navy-300">
              <Clock className="w-3 h-3" />
              {formattedDate}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onView();
            }}
            className="p-2 text-navy-300 hover:text-terra-400 hover:bg-terra-400/10 rounded-lg transition-all"
            title="View analysis"
          >
            <ExternalLink className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="p-2 text-navy-300 hover:text-danger-500 hover:bg-danger-500/10 rounded-lg transition-all"
            title="Delete analysis"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
