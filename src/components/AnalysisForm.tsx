"use client";

import { useState } from "react";
import {
  BarChart3,
  FileSpreadsheet,
  Scale,
  Building2,
  ShieldAlert,
  TrendingUp,
  Gem,
  ArrowLeft,
  Loader2,
  Sparkles,
} from "lucide-react";
import { AnalysisPrompt, AnalysisRequest } from "@/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BarChart3,
  FileSpreadsheet,
  Scale,
  Building2,
  ShieldAlert,
  TrendingUp,
  Gem,
};

interface AnalysisFormProps {
  prompt: AnalysisPrompt;
  onSubmit: (request: AnalysisRequest) => void;
  onBack: () => void;
  isLoading: boolean;
}

export default function AnalysisForm({
  prompt,
  onSubmit,
  onBack,
  isLoading,
}: AnalysisFormProps) {
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const Icon = iconMap[prompt.icon] || BarChart3;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ticker = inputs.ticker || inputs.company_name || "Unknown";
    onSubmit({
      type: prompt.id,
      ticker: ticker.toUpperCase(),
      inputs,
    });
  };

  const isValid = prompt.fields
    .filter((f) => f.required)
    .every((f) => inputs[f.id]?.trim());

  return (
    <div className="max-w-2xl mx-auto">
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-navy-400 hover:text-terra-400 transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to analysis types
      </button>

      {/* Header */}
      <div className="card p-6 mb-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center justify-center w-12 h-12 bg-terra-400/10 rounded-xl">
            <Icon className="w-6 h-6 text-terra-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-navy-700">{prompt.title}</h2>
            <p className="text-sm text-navy-400">{prompt.description}</p>
          </div>
        </div>

        {/* Prompt Preview */}
        <div className="bg-cream-100 rounded-xl p-4 border border-cream-200">
          <p className="text-xs font-medium text-navy-400 uppercase tracking-wider mb-2">
            AI Prompt Preview
          </p>
          <p className="text-sm text-navy-600 leading-relaxed italic">
            &ldquo;{prompt.prompt.split("\n")[0].replace(/\{(\w+)\}/g, (_, key) => {
              return inputs[key] ? inputs[key] : `[${key}]`;
            })}&rdquo;
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="card p-6">
        <h3 className="text-base font-semibold text-navy-700 mb-4">
          Enter Analysis Details
        </h3>
        <div className="space-y-4">
          {prompt.fields.map((field) => (
            <div key={field.id}>
              <label
                htmlFor={field.id}
                className="block text-sm font-medium text-navy-600 mb-1.5"
              >
                {field.label}
                {field.required && (
                  <span className="text-terra-400 ml-1">*</span>
                )}
              </label>
              {field.type === "textarea" ? (
                <textarea
                  id={field.id}
                  placeholder={field.placeholder}
                  rows={5}
                  className="textarea-field"
                  value={inputs[field.id] || ""}
                  onChange={(e) =>
                    setInputs({ ...inputs, [field.id]: e.target.value })
                  }
                />
              ) : (
                <input
                  id={field.id}
                  type="text"
                  placeholder={field.placeholder}
                  className="input-field"
                  value={inputs[field.id] || ""}
                  onChange={(e) =>
                    setInputs({ ...inputs, [field.id]: e.target.value })
                  }
                />
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="submit"
            disabled={!isValid || isLoading}
            className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Run Analysis
              </>
            )}
          </button>
          <button type="button" onClick={onBack} className="btn-secondary">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
