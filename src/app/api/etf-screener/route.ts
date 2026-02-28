import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { callAI } from "@/lib/ai";
import { etfRegressionPrompt } from "@/lib/prompts";
import { saveAnalysis } from "@/lib/db";
import {
  linearRegression,
  generateETFSignal,
  RegressionResult,
  ETFSignal,
} from "@/lib/regression";
import { fetchPriceData, formatPriceSummary } from "@/lib/market-data";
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
    const timeframe = body.timeframe || "1y";

    // Fetch live price data from Yahoo Finance
    const marketData = await fetchPriceData(ticker, timeframe);
    const prices = marketData.prices;

    // Run regression and signal computation
    const regression = linearRegression(prices);
    const signal = generateETFSignal(prices);

    // Build computed data context for AI
    const priceSummary = formatPriceSummary(marketData);
    const computedDataContext = `${priceSummary}

COMPUTED REGRESSION DATA (from ${prices.length} daily closing prices, auto-fetched):
- Linear Regression Slope: ${regression.slope.toFixed(6)} per day (${regression.trendDirection} trend)
- R-Squared: ${(regression.rSquared * 100).toFixed(2)}% (${regression.rSquared > 0.7 ? "strong" : regression.rSquared > 0.4 ? "moderate" : "weak"} trend reliability)
- Current Price: $${prices[prices.length - 1].toFixed(2)}
- Regression Fair Value: $${regression.predictions[regression.predictions.length - 1].toFixed(2)}
- Upper Channel (1.5 std dev): $${regression.upperChannel[regression.upperChannel.length - 1].toFixed(2)}
- Lower Channel (1.5 std dev): $${regression.lowerChannel[regression.lowerChannel.length - 1].toFixed(2)}
- 30-Day Price Projection: $${regression.projectedPrice.toFixed(2)}
- Standard Error: $${regression.standardError.toFixed(4)}
- Slope Angle: ${regression.slopeAngle.toFixed(2)} degrees

COMPUTED TECHNICAL INDICATORS:
- SMA 20: $${signal.details.sma20.toFixed(2)}
- SMA 50: $${signal.details.sma50.toFixed(2)}
- SMA 200: $${signal.details.sma200.toFixed(2)}
- RSI (14): ${signal.details.rsi.toFixed(2)} (${signal.details.rsi > 70 ? "OVERBOUGHT" : signal.details.rsi < 30 ? "OVERSOLD" : "neutral"})
- Momentum (20-day): ${signal.details.momentum > 0 ? "+" : ""}${signal.details.momentum.toFixed(2)}%
- Price vs Regression Line: ${signal.details.priceVsRegression} (${signal.details.priceVsRegression === "above" ? "price is above trend" : signal.details.priceVsRegression === "below" ? "price is below trend — potential value" : "price is at trend"})
- Channel Position: ${signal.details.channelPosition} (${signal.details.channelPosition === "upper" ? "near overbought zone" : signal.details.channelPosition === "lower" ? "near oversold zone" : "in the middle of channel"})

COMPUTED COMBINED SIGNAL:
- Regression Signal: ${signal.regressionSignal}
- Technical Signal: ${signal.technicalSignal}
- Overall Signal: ${signal.overall.toUpperCase()}
- Confidence: ${signal.confidence}%

Use this computed data as the foundation for your analysis. Validate the regression findings, add fundamental ETF analysis (expense ratio, AUM, holdings, sector allocation, fund flows), and produce your final recommendation.`;

    // Build the AI prompt
    const fullPrompt = etfRegressionPrompt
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
        timeframe,
        name: marketData.name,
        exchange: marketData.exchangeName,
        dataPoints: String(prices.length),
      },
      result: aiAnalysis,
      createdAt: new Date().toISOString(),
    });

    // Build response
    const result: ETFScreenerResult = {
      id: uuidv4(),
      ticker,
      name: marketData.name,
      signal,
      aiAnalysis,
      computedRegression: regression,
      pricesUsed: prices,
      dates: marketData.dates,
      currentPrice: prices[prices.length - 1],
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
