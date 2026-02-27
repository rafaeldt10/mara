import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { callAI } from "@/lib/ai";
import { getPrompt, buildPrompt } from "@/lib/prompts";
import { saveAnalysis } from "@/lib/db";
import { AnalysisRequest, Analysis } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const body: AnalysisRequest = await request.json();

    if (!body.type || !body.ticker) {
      return NextResponse.json(
        { error: "Missing required fields: type, ticker" },
        { status: 400 }
      );
    }

    const prompt = getPrompt(body.type);
    if (!prompt) {
      return NextResponse.json(
        { error: `Unknown analysis type: ${body.type}` },
        { status: 400 }
      );
    }

    // Build the full prompt with user inputs
    const fullPrompt = buildPrompt(prompt, {
      ...body.inputs,
      ticker: body.ticker,
    });

    // Call AI provider
    const result = await callAI(fullPrompt);

    // Create analysis record
    const analysis: Analysis = {
      id: uuidv4(),
      type: body.type,
      title: `${body.ticker} — ${prompt.shortTitle}`,
      ticker: body.ticker.toUpperCase(),
      inputs: body.inputs,
      result,
      createdAt: new Date().toISOString(),
    };

    // Save to JSON database
    await saveAnalysis(analysis);

    return NextResponse.json(analysis);
  } catch (error) {
    console.error("Analysis error:", error);
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
