import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { callAI } from "@/lib/ai";
import { etfRegressionPrompt, buildPrompt } from "@/lib/prompts";
import { saveAnalysis } from "@/lib/db";
import {
  linearRegression,
  generateETFSignal,
  parsePrices,
  RegressionResult,
  ETFSignal,
} from "@/lib/regression";
import { ETFScreenerRequest, ETFScreenerResult } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const body: ETFScreenerRequest = await request.json();

    if (!body.ticker) {
      return NextResponse.json(
        { error: "Missing required field: ticker" },
        { status: 400 }
      );
    }

    const ticker = body.ticker.toUpperCase().trim();

    // Parse price data if provided
    let prices: number[] = [];
    let regression: RegressionResult | null = null;
    let signal: ETFSignal | null = null;
    let computedDataContext = "";

    if (body.priceData) {
      prices = parsePrices(body.priceData);

      if (prices.length >= 10) {
        // Run local regression computation
        regression = linearRegression(prices);
        signal = generateETFSignal(prices);

        // Build context string for AI with computed data
        computedDataContext = `
COMPUTED REGRESSION DATA (from ${prices.length} price points provided by the user):
- Linear Regression Slope: ${regression.slope.toFixed(6)} (${regression.trendDirection} trend)
- R-Squared: ${(regression.rSquared * 100).toFixed(2)}% (${regression.rSquared > 0.7 ? "strong" : regression.rSquared > 0.4 ? "moderate" : "weak"} trend reliability)
- Current Price: $${prices[prices.length - 1].toFixed(2)}
- Regression Fair Value: $${regression.predictions[regression.predictions.length - 1].toFixed(2)}
- Upper Channel: $${regression.upperChannel[regression.upperChannel.length - 1].toFixed(2)}
- Lower Channel: $${regression.lowerChannel[regression.lowerChannel.length - 1].toFixed(2)}
- 30-Day Projection: $${regression.projectedPrice.toFixed(2)}
- Standard Error: ${regression.standardError.toFixed(4)}

COMPUTED TECHNICAL INDICATORS:
- SMA 20: $${signal.details.sma20.toFixed(2)}
- SMA 50: $${signal.details.sma50.toFixed(2)}
- SMA 200: $${signal.details.sma200.toFixed(2)}
- RSI (14): ${signal.details.rsi.toFixed(2)} (${signal.details.rsi > 70 ? "OVERBOUGHT" : signal.details.rsi < 30 ? "OVERSOLD" : "neutral"})
- Momentum (20-period): ${signal.details.momentum.toFixed(2)}%
- Price vs Regression Line: ${signal.details.priceVsRegression}
- Channel Position: ${signal.details.channelPosition}

COMPUTED SIGNAL:
- Regression Signal: ${signal.regressionSignal}
- Technical Signal: ${signal.technicalSignal}
- Overall Signal: ${signal.overall.toUpperCase()}
- Confidence: ${signal.confidence}%

Please incorporate this computed data into your analysis and validate or augment these findings with your fundamental analysis of the ETF.`;
      } else if (prices.length > 0) {
        computedDataContext =
          "Note: User provided price data but it contained fewer than 10 valid data points, which is insufficient for reliable regression. Please perform the analysis based on your knowledge of this ETF.";
      }
    }

    if (!computedDataContext) {
      computedDataContext = `No price data was provided. Please perform the full linear regression analysis based on your knowledge of ${ticker}'s recent price history for the ${body.timeframe} timeframe. Estimate regression parameters and provide your best analysis.`;
    }

    // Build the AI prompt
    let fullPrompt = etfRegressionPrompt
      .replace(/\{ticker\}/g, ticker)
      .replace(/\{computed_data\}/g, computedDataContext)
      .replace(
        /\{additional_context\}/g,
        body.additionalContext
          ? `Additional context from user: ${body.additionalContext}`
          : ""
      )
      .trim();

    // Call AI
    const aiAnalysis = await callAI(fullPrompt);

    // Save to history
    await saveAnalysis({
      id: uuidv4(),
      type: "etf-regression-analysis",
      title: `${ticker} — ETF Regression`,
      ticker,
      inputs: {
        timeframe: body.timeframe,
        hasPriceData: prices.length > 0 ? "yes" : "no",
        priceDataPoints: String(prices.length),
      },
      result: aiAnalysis,
      createdAt: new Date().toISOString(),
    });

    // Build response
    const result: ETFScreenerResult = {
      id: uuidv4(),
      ticker,
      signal,
      aiAnalysis,
      computedRegression: regression,
      pricesUsed: prices,
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error("ETF Screener error:", error);
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
