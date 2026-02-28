"use client";

import {
  TrendingUp,
  TrendingDown,
  Minus,
  ArrowUpCircle,
  ArrowDownCircle,
} from "lucide-react";

type Signal = "strong-buy" | "buy" | "hold" | "sell" | "strong-sell";
type TrendSignal = "bullish" | "bearish" | "neutral";

const signalConfig: Record<
  Signal,
  { label: string; color: string; bg: string; border: string; icon: typeof TrendingUp }
> = {
  "strong-buy": {
    label: "STRONG BUY",
    color: "text-green-700",
    bg: "bg-green-50",
    border: "border-green-200",
    icon: ArrowUpCircle,
  },
  buy: {
    label: "BUY",
    color: "text-sage-600",
    bg: "bg-sage-50",
    border: "border-sage-200",
    icon: TrendingUp,
  },
  hold: {
    label: "HOLD",
    color: "text-navy-600",
    bg: "bg-navy-50",
    border: "border-navy-200",
    icon: Minus,
  },
  sell: {
    label: "SELL",
    color: "text-terra-600",
    bg: "bg-terra-50",
    border: "border-terra-200",
    icon: TrendingDown,
  },
  "strong-sell": {
    label: "STRONG SELL",
    color: "text-danger-600",
    bg: "bg-red-50",
    border: "border-red-200",
    icon: ArrowDownCircle,
  },
};

const trendConfig: Record<
  TrendSignal,
  { label: string; color: string; bg: string }
> = {
  bullish: { label: "Bullish", color: "text-sage-600", bg: "bg-sage-50" },
  bearish: { label: "Bearish", color: "text-terra-600", bg: "bg-terra-50" },
  neutral: { label: "Neutral", color: "text-navy-500", bg: "bg-navy-50" },
};

interface SignalBadgeProps {
  signal: Signal;
  size?: "sm" | "md" | "lg";
}

export function SignalBadge({ signal, size = "md" }: SignalBadgeProps) {
  const config = signalConfig[signal];
  const Icon = config.icon;

  const sizeClasses = {
    sm: "px-3 py-1 text-xs gap-1.5",
    md: "px-4 py-2 text-sm gap-2",
    lg: "px-6 py-3 text-base gap-2.5",
  };

  const iconSizes = { sm: "w-3 h-3", md: "w-4 h-4", lg: "w-5 h-5" };

  return (
    <span
      className={`inline-flex items-center font-bold rounded-full border ${config.bg} ${config.border} ${config.color} ${sizeClasses[size]}`}
    >
      <Icon className={iconSizes[size]} />
      {config.label}
    </span>
  );
}

interface TrendBadgeProps {
  signal: TrendSignal;
  label?: string;
}

export function TrendBadge({ signal, label }: TrendBadgeProps) {
  const config = trendConfig[signal];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full ${config.bg} ${config.color}`}
    >
      {signal === "bullish" && <TrendingUp className="w-3 h-3" />}
      {signal === "bearish" && <TrendingDown className="w-3 h-3" />}
      {signal === "neutral" && <Minus className="w-3 h-3" />}
      {label || config.label}
    </span>
  );
}

interface ConfidenceMeterProps {
  value: number; // 0-100
}

export function ConfidenceMeter({ value }: ConfidenceMeterProps) {
  const getColor = () => {
    if (value >= 70) return "bg-sage-400";
    if (value >= 40) return "bg-terra-400";
    return "bg-navy-300";
  };

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <span className="text-xs text-navy-500">Confidence</span>
        <span className="text-xs font-semibold text-navy-700">{value}%</span>
      </div>
      <div className="h-2 bg-cream-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${getColor()}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
