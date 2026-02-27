"use client";

import {
  BarChart3,
  FileSpreadsheet,
  Scale,
  Building2,
  ShieldAlert,
  TrendingUp,
  Gem,
  ArrowRight,
} from "lucide-react";
import { AnalysisPrompt } from "@/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BarChart3,
  FileSpreadsheet,
  Scale,
  Building2,
  ShieldAlert,
  TrendingUp,
  Gem,
};

const colorMap: Record<string, { bg: string; icon: string; border: string }> = {
  "from-navy-700 to-navy-900": {
    bg: "bg-navy-700/10",
    icon: "text-navy-700",
    border: "group-hover:border-navy-400/40",
  },
  "from-terra-400 to-terra-600": {
    bg: "bg-terra-400/10",
    icon: "text-terra-400",
    border: "group-hover:border-terra-400/40",
  },
  "from-emerald-600 to-emerald-800": {
    bg: "bg-sage-300/10",
    icon: "text-sage-400",
    border: "group-hover:border-sage-300/40",
  },
  "from-blue-600 to-blue-800": {
    bg: "bg-navy-500/10",
    icon: "text-navy-500",
    border: "group-hover:border-navy-500/40",
  },
  "from-red-600 to-red-800": {
    bg: "bg-danger-500/10",
    icon: "text-danger-500",
    border: "group-hover:border-danger-400/40",
  },
  "from-violet-600 to-violet-800": {
    bg: "bg-terra-600/10",
    icon: "text-terra-600",
    border: "group-hover:border-terra-600/40",
  },
  "from-gold-500 to-navy-800": {
    bg: "bg-terra-400/10",
    icon: "text-terra-400",
    border: "group-hover:border-terra-400/40",
  },
};

interface AnalysisCardProps {
  prompt: AnalysisPrompt;
  onClick: () => void;
}

export default function AnalysisCard({ prompt, onClick }: AnalysisCardProps) {
  const Icon = iconMap[prompt.icon] || BarChart3;
  const colors = colorMap[prompt.color] || colorMap["from-navy-700 to-navy-900"];

  return (
    <button
      onClick={onClick}
      className={`group w-full text-left card-hover p-6 ${colors.border}`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`flex items-center justify-center w-12 h-12 ${colors.bg} rounded-xl shrink-0`}
        >
          <Icon className={`w-6 h-6 ${colors.icon}`} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-navy-700 mb-1 group-hover:text-terra-500 transition-colors">
            {prompt.title}
          </h3>
          <p className="text-sm text-navy-400 leading-relaxed line-clamp-2">
            {prompt.description}
          </p>
        </div>
        <ArrowRight className="w-5 h-5 text-cream-400 group-hover:text-terra-400 transition-all group-hover:translate-x-1 shrink-0 mt-1" />
      </div>
    </button>
  );
}
