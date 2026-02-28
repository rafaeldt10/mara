"use client";

import { RegressionResult } from "@/lib/regression";

interface RegressionChartProps {
  prices: number[];
  regression: RegressionResult;
  ticker: string;
}

export default function RegressionChart({
  prices,
  regression,
  ticker,
}: RegressionChartProps) {
  // SVG Chart dimensions
  const width = 700;
  const height = 300;
  const padding = { top: 20, right: 20, bottom: 30, left: 60 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  // Data bounds
  const allValues = [
    ...prices,
    ...regression.upperChannel,
    ...regression.lowerChannel,
  ];
  const minY = Math.min(...allValues) * 0.995;
  const maxY = Math.max(...allValues) * 1.005;
  const rangeY = maxY - minY;

  // Scales
  const xScale = (i: number) => padding.left + (i / (prices.length - 1)) * chartW;
  const yScale = (v: number) =>
    padding.top + chartH - ((v - minY) / rangeY) * chartH;

  // Generate path data
  const pricePath = prices
    .map((p, i) => `${i === 0 ? "M" : "L"} ${xScale(i)} ${yScale(p)}`)
    .join(" ");

  const regressionPath = regression.predictions
    .map((p, i) => `${i === 0 ? "M" : "L"} ${xScale(i)} ${yScale(p)}`)
    .join(" ");

  const upperPath = regression.upperChannel
    .map((p, i) => `${i === 0 ? "M" : "L"} ${xScale(i)} ${yScale(p)}`)
    .join(" ");

  const lowerPath = regression.lowerChannel
    .map((p, i) => `${i === 0 ? "M" : "L"} ${xScale(i)} ${yScale(p)}`)
    .join(" ");

  // Channel fill area
  const channelFill =
    regression.upperChannel
      .map((p, i) => `${i === 0 ? "M" : "L"} ${xScale(i)} ${yScale(p)}`)
      .join(" ") +
    " " +
    [...regression.lowerChannel]
      .reverse()
      .map(
        (p, i) =>
          `L ${xScale(regression.lowerChannel.length - 1 - i)} ${yScale(p)}`
      )
      .join(" ") +
    " Z";

  // Y-axis labels
  const yTicks = 5;
  const yLabels = Array.from({ length: yTicks + 1 }, (_, i) => {
    const val = minY + (rangeY * i) / yTicks;
    return { value: val, y: yScale(val) };
  });

  // Current price indicator
  const currentPrice = prices[prices.length - 1];
  const lastPrediction = regression.predictions[regression.predictions.length - 1];

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-navy-700">
          {ticker} Linear Regression Channel
        </h3>
        <div className="flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-terra-400 rounded-full" />
            Price
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-navy-600 rounded-full" />
            Regression
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-sage-300 rounded-full opacity-50" />
            Channel
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Grid lines */}
        {yLabels.map((tick, i) => (
          <g key={i}>
            <line
              x1={padding.left}
              y1={tick.y}
              x2={width - padding.right}
              y2={tick.y}
              stroke="#E2DCD1"
              strokeWidth="0.5"
              strokeDasharray="4,4"
            />
            <text
              x={padding.left - 8}
              y={tick.y + 4}
              textAnchor="end"
              fontSize="10"
              fill="#5e7a9e"
            >
              ${tick.value.toFixed(2)}
            </text>
          </g>
        ))}

        {/* Channel fill */}
        <path d={channelFill} fill="#7A9E7E" opacity="0.08" />

        {/* Upper channel */}
        <path
          d={upperPath}
          fill="none"
          stroke="#7A9E7E"
          strokeWidth="1"
          strokeDasharray="4,4"
          opacity="0.5"
        />

        {/* Lower channel */}
        <path
          d={lowerPath}
          fill="none"
          stroke="#7A9E7E"
          strokeWidth="1"
          strokeDasharray="4,4"
          opacity="0.5"
        />

        {/* Regression line */}
        <path
          d={regressionPath}
          fill="none"
          stroke="#1B2A4A"
          strokeWidth="2"
          strokeDasharray="6,3"
        />

        {/* Price line */}
        <path
          d={pricePath}
          fill="none"
          stroke="#C9704A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Current price dot */}
        <circle
          cx={xScale(prices.length - 1)}
          cy={yScale(currentPrice)}
          r="4"
          fill="#C9704A"
          stroke="white"
          strokeWidth="2"
        />

        {/* Current regression dot */}
        <circle
          cx={xScale(prices.length - 1)}
          cy={yScale(lastPrediction)}
          r="3"
          fill="#1B2A4A"
          stroke="white"
          strokeWidth="1.5"
        />
      </svg>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
        <div className="bg-cream-100 rounded-xl p-3 text-center">
          <p className="text-[10px] uppercase tracking-wider text-navy-400 mb-0.5">
            Current Price
          </p>
          <p className="text-base font-bold text-navy-700">
            ${currentPrice.toFixed(2)}
          </p>
        </div>
        <div className="bg-cream-100 rounded-xl p-3 text-center">
          <p className="text-[10px] uppercase tracking-wider text-navy-400 mb-0.5">
            Regression Value
          </p>
          <p className="text-base font-bold text-navy-700">
            ${lastPrediction.toFixed(2)}
          </p>
        </div>
        <div className="bg-cream-100 rounded-xl p-3 text-center">
          <p className="text-[10px] uppercase tracking-wider text-navy-400 mb-0.5">
            R-Squared
          </p>
          <p className="text-base font-bold text-navy-700">
            {(regression.rSquared * 100).toFixed(1)}%
          </p>
        </div>
        <div className="bg-cream-100 rounded-xl p-3 text-center">
          <p className="text-[10px] uppercase tracking-wider text-navy-400 mb-0.5">
            30-Day Projection
          </p>
          <p className="text-base font-bold text-navy-700">
            ${regression.projectedPrice.toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}
