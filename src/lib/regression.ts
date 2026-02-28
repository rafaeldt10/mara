export interface RegressionResult {
  slope: number;
  intercept: number;
  rSquared: number;
  standardError: number;
  predictions: number[];
  residuals: number[];
  trendDirection: "bullish" | "bearish" | "neutral";
  slopeAngle: number; // degrees
  projectedPrice: number;
  upperChannel: number[];
  lowerChannel: number[];
}

export interface ETFSignal {
  overall: "strong-buy" | "buy" | "hold" | "sell" | "strong-sell";
  regressionSignal: "bullish" | "bearish" | "neutral";
  technicalSignal: "bullish" | "bearish" | "neutral";
  fundamentalSignal: "bullish" | "bearish" | "neutral";
  confidence: number; // 0-100
  details: {
    regressionSlope: number;
    rSquared: number;
    priceVsRegression: "above" | "below" | "at";
    channelPosition: "upper" | "middle" | "lower";
    projectedPrice30d: number;
    sma20: number;
    sma50: number;
    sma200: number;
    rsi: number;
    momentum: number;
  };
}

/**
 * Compute linear regression: y = slope * x + intercept
 * Uses ordinary least squares (OLS) method
 */
export function linearRegression(prices: number[]): RegressionResult {
  const n = prices.length;
  if (n < 2) {
    throw new Error("Need at least 2 data points for regression");
  }

  // x values are 0, 1, 2, ..., n-1 (time periods)
  const xValues = Array.from({ length: n }, (_, i) => i);

  // Calculate means
  const xMean = xValues.reduce((a, b) => a + b, 0) / n;
  const yMean = prices.reduce((a, b) => a + b, 0) / n;

  // Calculate slope and intercept
  let numerator = 0;
  let denominator = 0;
  for (let i = 0; i < n; i++) {
    numerator += (xValues[i] - xMean) * (prices[i] - yMean);
    denominator += (xValues[i] - xMean) ** 2;
  }

  const slope = numerator / denominator;
  const intercept = yMean - slope * xMean;

  // Predictions
  const predictions = xValues.map((x) => slope * x + intercept);

  // Residuals
  const residuals = prices.map((y, i) => y - predictions[i]);

  // R-squared
  const ssRes = residuals.reduce((a, r) => a + r ** 2, 0);
  const ssTot = prices.reduce((a, y) => a + (y - yMean) ** 2, 0);
  const rSquared = ssTot === 0 ? 0 : 1 - ssRes / ssTot;

  // Standard error of residuals
  const standardError = Math.sqrt(ssRes / (n - 2));

  // Channel bands (1.5 standard deviations)
  const upperChannel = predictions.map((p) => p + 1.5 * standardError);
  const lowerChannel = predictions.map((p) => p - 1.5 * standardError);

  // Slope angle in degrees (normalized to price scale)
  const avgPrice = yMean;
  const normalizedSlope = (slope / avgPrice) * 100; // % change per period
  const slopeAngle = Math.atan(normalizedSlope) * (180 / Math.PI);

  // Trend direction
  let trendDirection: "bullish" | "bearish" | "neutral";
  if (normalizedSlope > 0.05) trendDirection = "bullish";
  else if (normalizedSlope < -0.05) trendDirection = "bearish";
  else trendDirection = "neutral";

  // Project price 30 periods ahead
  const projectedPrice = slope * (n + 30) + intercept;

  return {
    slope,
    intercept,
    rSquared,
    standardError,
    predictions,
    residuals,
    trendDirection,
    slopeAngle,
    projectedPrice,
    upperChannel,
    lowerChannel,
  };
}

/**
 * Simple Moving Average
 */
export function sma(prices: number[], period: number): number {
  if (prices.length < period) return prices[prices.length - 1];
  const slice = prices.slice(-period);
  return slice.reduce((a, b) => a + b, 0) / period;
}

/**
 * Relative Strength Index (RSI)
 */
export function rsi(prices: number[], period: number = 14): number {
  if (prices.length < period + 1) return 50;

  let gains = 0;
  let losses = 0;

  for (let i = prices.length - period; i < prices.length; i++) {
    const change = prices[i] - prices[i - 1];
    if (change > 0) gains += change;
    else losses += Math.abs(change);
  }

  const avgGain = gains / period;
  const avgLoss = losses / period;

  if (avgLoss === 0) return 100;
  const rs = avgGain / avgLoss;
  return 100 - 100 / (1 + rs);
}

/**
 * Price momentum (rate of change over N periods)
 */
export function momentum(prices: number[], period: number = 20): number {
  if (prices.length < period + 1) return 0;
  const current = prices[prices.length - 1];
  const past = prices[prices.length - 1 - period];
  return ((current - past) / past) * 100;
}

/**
 * Generate combined ETF signal from regression + technicals
 */
export function generateETFSignal(prices: number[]): ETFSignal {
  const regression = linearRegression(prices);
  const currentPrice = prices[prices.length - 1];
  const lastPrediction = regression.predictions[regression.predictions.length - 1];
  const lastUpper = regression.upperChannel[regression.upperChannel.length - 1];
  const lastLower = regression.lowerChannel[regression.lowerChannel.length - 1];

  // Technical indicators
  const sma20Val = sma(prices, 20);
  const sma50Val = sma(prices, 50);
  const sma200Val = sma(prices, Math.min(200, prices.length));
  const rsiVal = rsi(prices);
  const momentumVal = momentum(prices);

  // Price vs regression line
  const priceVsRegression =
    currentPrice > lastPrediction * 1.005
      ? "above"
      : currentPrice < lastPrediction * 0.995
        ? "below"
        : "at";

  // Channel position
  const channelRange = lastUpper - lastLower;
  const priceInChannel = (currentPrice - lastLower) / channelRange;
  const channelPosition: "upper" | "middle" | "lower" =
    priceInChannel > 0.66 ? "upper" : priceInChannel < 0.33 ? "lower" : "middle";

  // --- Scoring System ---
  let score = 0; // -100 to +100

  // 1. Regression trend (weight: 30%)
  if (regression.trendDirection === "bullish") score += 30;
  else if (regression.trendDirection === "bearish") score -= 30;

  // Bonus for strong R² (trend reliability)
  if (regression.rSquared > 0.7) {
    score += regression.trendDirection === "bullish" ? 10 : -10;
  }

  // 2. Price relative to regression (weight: 15%)
  if (priceVsRegression === "below" && regression.trendDirection === "bullish") {
    score += 15; // Below trend in uptrend = buying opportunity
  } else if (priceVsRegression === "above" && regression.trendDirection === "bearish") {
    score -= 15; // Above trend in downtrend = selling opportunity
  }

  // 3. Moving average alignment (weight: 25%)
  if (currentPrice > sma20Val && sma20Val > sma50Val) score += 25;
  else if (currentPrice < sma20Val && sma20Val < sma50Val) score -= 25;
  else if (currentPrice > sma50Val) score += 10;
  else score -= 10;

  if (prices.length >= 200) {
    if (currentPrice > sma200Val) score += 5;
    else score -= 5;
  }

  // 4. RSI (weight: 15%)
  if (rsiVal < 30) score += 15; // Oversold = buy signal
  else if (rsiVal > 70) score -= 15; // Overbought = sell signal
  else if (rsiVal < 45) score += 5;
  else if (rsiVal > 55) score -= 5;

  // 5. Momentum (weight: 15%)
  if (momentumVal > 5) score += 15;
  else if (momentumVal > 0) score += 7;
  else if (momentumVal < -5) score -= 15;
  else score -= 7;

  // Clamp score
  score = Math.max(-100, Math.min(100, score));

  // Determine signals
  const regressionSignal = regression.trendDirection;

  let technicalSignal: "bullish" | "bearish" | "neutral";
  const techScore =
    (currentPrice > sma20Val ? 1 : -1) +
    (currentPrice > sma50Val ? 1 : -1) +
    (rsiVal < 40 ? 1 : rsiVal > 60 ? -1 : 0) +
    (momentumVal > 0 ? 1 : -1);
  if (techScore >= 2) technicalSignal = "bullish";
  else if (techScore <= -2) technicalSignal = "bearish";
  else technicalSignal = "neutral";

  // Fundamental signal is determined by AI (we default to neutral for computed version)
  const fundamentalSignal: "bullish" | "bearish" | "neutral" = "neutral";

  // Overall signal
  let overall: ETFSignal["overall"];
  if (score >= 50) overall = "strong-buy";
  else if (score >= 20) overall = "buy";
  else if (score <= -50) overall = "strong-sell";
  else if (score <= -20) overall = "sell";
  else overall = "hold";

  const confidence = Math.min(100, Math.abs(score) + regression.rSquared * 30);

  return {
    overall,
    regressionSignal,
    technicalSignal,
    fundamentalSignal,
    confidence: Math.round(confidence),
    details: {
      regressionSlope: regression.slope,
      rSquared: regression.rSquared,
      priceVsRegression,
      channelPosition,
      projectedPrice30d: regression.projectedPrice,
      sma20: sma20Val,
      sma50: sma50Val,
      sma200: sma200Val,
      rsi: rsiVal,
      momentum: momentumVal,
    },
  };
}

/**
 * Parse price data from user text input (CSV, newlines, or spaces)
 */
export function parsePrices(input: string): number[] {
  return input
    .split(/[\n,;\s]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
    .map(Number)
    .filter((n) => !isNaN(n) && n > 0);
}
