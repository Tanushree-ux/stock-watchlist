export function generateMatchingPoints(capMarketLTP, percentChange, length = 30, symbol = "") {
  if (typeof capMarketLTP !== "number" || typeof percentChange !== "number") return [];
  const startPrice = capMarketLTP / (1 + percentChange / 100);
  const phase = symbol
    ? Array.from(symbol).reduce((acc, c) => acc + c.charCodeAt(0), 0) % 10
    : 0;
  return Array.from({ length }, (_, i) => {
    const t = i / (length - 1);
    // Linear interpolation
    const base = startPrice + (capMarketLTP - startPrice) * t;
    // More visible up/down: combine two waves and a phase offset
    const wave =
      Math.sin((i + phase) / 2) * (capMarketLTP * 0.015) +
      Math.cos((i + phase) / 5) * (capMarketLTP * 0.01);
    return base + wave;
  });
}