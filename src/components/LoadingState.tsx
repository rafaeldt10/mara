"use client";

import { Loader2 } from "lucide-react";

export default function LoadingState({ ticker }: { ticker: string }) {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="card p-8 text-center">
        {/* Animated loader */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="w-16 h-16 rounded-full border-4 border-cream-200"></div>
            <div className="absolute inset-0 w-16 h-16 rounded-full border-4 border-terra-400 border-t-transparent animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Loader2 className="w-6 h-6 text-terra-400 animate-pulse-terra" />
            </div>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-navy-700 mb-2">
          Analyzing {ticker}...
        </h3>
        <p className="text-sm text-navy-400 mb-8">
          Our AI is generating a comprehensive analysis. This may take a moment.
        </p>

        {/* Shimmer placeholders */}
        <div className="space-y-3 text-left">
          <div className="shimmer h-4 rounded-lg w-full"></div>
          <div className="shimmer h-4 rounded-lg w-5/6"></div>
          <div className="shimmer h-4 rounded-lg w-4/6"></div>
          <div className="shimmer h-8 rounded-lg w-full mt-4"></div>
          <div className="shimmer h-4 rounded-lg w-full"></div>
          <div className="shimmer h-4 rounded-lg w-3/4"></div>
          <div className="shimmer h-4 rounded-lg w-5/6"></div>
        </div>
      </div>
    </div>
  );
}
