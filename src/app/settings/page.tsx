"use client";

import { useState } from "react";
import Header from "@/components/Header";
import { Settings, Key, Cpu, Check, AlertCircle } from "lucide-react";

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-cream-100">
      <Header />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="flex items-center justify-center w-10 h-10 bg-navy-700/10 rounded-xl">
            <Settings className="w-5 h-5 text-navy-700" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-navy-700">Settings</h1>
            <p className="text-sm text-navy-400">
              Configure your AI provider and API keys
            </p>
          </div>
        </div>

        {/* Info notice */}
        <div className="card p-5 mb-6 bg-sage-50/50 border-sage-200">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-sage-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-navy-700 mb-1">
                Server-side Configuration
              </p>
              <p className="text-sm text-navy-500">
                API keys are configured via environment variables on the server.
                Create a{" "}
                <code className="bg-cream-200 px-1.5 py-0.5 rounded text-xs font-mono">
                  .env.local
                </code>{" "}
                file in the project root with your API keys. See{" "}
                <code className="bg-cream-200 px-1.5 py-0.5 rounded text-xs font-mono">
                  .env.local.example
                </code>{" "}
                for the template.
              </p>
            </div>
          </div>
        </div>

        {/* Provider Settings */}
        <div className="card p-6 mb-6">
          <div className="flex items-center gap-3 mb-5">
            <Cpu className="w-5 h-5 text-terra-400" />
            <h2 className="text-base font-semibold text-navy-700">
              AI Provider
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-navy-600 mb-1.5">
                Provider
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div className="card-hover p-4 border-terra-400/30 shadow-soft">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-navy-700 rounded-lg flex items-center justify-center text-white text-xs font-bold">
                      AI
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-navy-700">
                        OpenAI
                      </p>
                      <p className="text-xs text-navy-400">GPT-4o</p>
                    </div>
                  </div>
                </div>
                <div className="card-hover p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-terra-400 rounded-lg flex items-center justify-center text-white text-xs font-bold">
                      C
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-navy-700">
                        Anthropic
                      </p>
                      <p className="text-xs text-navy-400">Claude Sonnet</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* API Keys */}
        <div className="card p-6 mb-6">
          <div className="flex items-center gap-3 mb-5">
            <Key className="w-5 h-5 text-terra-400" />
            <h2 className="text-base font-semibold text-navy-700">
              Environment Variables
            </h2>
          </div>

          <div className="bg-navy-700 rounded-xl p-5 font-mono text-sm">
            <p className="text-navy-200 mb-1">
              <span className="text-sage-300"># .env.local</span>
            </p>
            <p className="text-cream-100 mb-3">
              <span className="text-terra-300">AI_PROVIDER</span>=openai
            </p>
            <p className="text-navy-200 mb-1">
              <span className="text-sage-300"># OpenAI</span>
            </p>
            <p className="text-cream-100 mb-1">
              <span className="text-terra-300">OPENAI_API_KEY</span>
              =sk-your-key-here
            </p>
            <p className="text-cream-100 mb-3">
              <span className="text-terra-300">OPENAI_MODEL</span>=gpt-4o
            </p>
            <p className="text-navy-200 mb-1">
              <span className="text-sage-300"># Anthropic</span>
            </p>
            <p className="text-cream-100 mb-1">
              <span className="text-terra-300">ANTHROPIC_API_KEY</span>
              =sk-ant-your-key-here
            </p>
            <p className="text-cream-100">
              <span className="text-terra-300">ANTHROPIC_MODEL</span>
              =claude-sonnet-4-20250514
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
