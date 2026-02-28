export interface PriceData {
  ticker: string;
  prices: number[]; // closing prices
  dates: string[]; // ISO date strings
  volumes: number[];
  highs: number[];
  lows: number[];
  opens: number[];
  currency: string;
  name: string;
  exchangeName: string;
}

const RANGE_MAP: Record<string, string> = {
  "3m": "3mo",
  "6m": "6mo",
  "1y": "1y",
  "2y": "2y",
};

/**
 * Fetch historical price data from Yahoo Finance API
 */
export async function fetchPriceData(
  ticker: string,
  timeframe: string = "1y"
): Promise<PriceData> {
  const range = RANGE_MAP[timeframe] || "1y";
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ticker)}?range=${range}&interval=1d&includePrePost=false`;

  const response = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0",
    },
  });

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`Ticker "${ticker}" not found. Please check the symbol.`);
    }
    throw new Error(
      `Failed to fetch market data for ${ticker} (HTTP ${response.status})`
    );
  }

  const data = await response.json();
  const result = data?.chart?.result?.[0];

  if (!result) {
    throw new Error(
      `No data available for "${ticker}". Make sure it's a valid ETF/stock ticker.`
    );
  }

  const meta = result.meta;
  const timestamps: number[] = result.timestamp || [];
  const quote = result.indicators?.quote?.[0];

  if (!quote || timestamps.length === 0) {
    throw new Error(`No price history found for "${ticker}".`);
  }

  // Filter out null values and align arrays
  const prices: number[] = [];
  const dates: string[] = [];
  const volumes: number[] = [];
  const highs: number[] = [];
  const lows: number[] = [];
  const opens: number[] = [];

  for (let i = 0; i < timestamps.length; i++) {
    const close = quote.close?.[i];
    if (close != null && !isNaN(close)) {
      prices.push(Number(close.toFixed(4)));
      dates.push(new Date(timestamps[i] * 1000).toISOString().split("T")[0]);
      volumes.push(quote.volume?.[i] || 0);
      highs.push(quote.high?.[i] || close);
      lows.push(quote.low?.[i] || close);
      opens.push(quote.open?.[i] || close);
    }
  }

  if (prices.length < 10) {
    throw new Error(
      `Insufficient price data for "${ticker}" — only ${prices.length} valid data points.`
    );
  }

  return {
    ticker: meta.symbol || ticker,
    prices,
    dates,
    volumes,
    highs,
    lows,
    opens,
    currency: meta.currency || "USD",
    name: meta.shortName || meta.longName || ticker,
    exchangeName: meta.exchangeName || "Unknown",
  };
}

/**
 * Format price data into a summary string for the AI prompt
 */
export function formatPriceSummary(data: PriceData): string {
  const n = data.prices.length;
  const current = data.prices[n - 1];
  const first = data.prices[0];
  const high52 = Math.max(...data.prices);
  const low52 = Math.min(...data.prices);
  const avgVolume =
    data.volumes.reduce((a, b) => a + b, 0) / data.volumes.length;
  const totalReturn = ((current - first) / first) * 100;

  return `
LIVE MARKET DATA for ${data.name} (${data.ticker}) on ${data.exchangeName}:
- Currency: ${data.currency}
- Data Period: ${data.dates[0]} to ${data.dates[n - 1]} (${n} trading days)
- Current Price: $${current.toFixed(2)}
- Period Start Price: $${first.toFixed(2)}
- Period High: $${high52.toFixed(2)}
- Period Low: $${low52.toFixed(2)}
- Total Period Return: ${totalReturn > 0 ? "+" : ""}${totalReturn.toFixed(2)}%
- Average Daily Volume: ${(avgVolume / 1_000_000).toFixed(2)}M
- Latest Volume: ${(data.volumes[n - 1] / 1_000_000).toFixed(2)}M`;
}
