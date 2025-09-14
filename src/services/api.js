import sampleStocks from "../data/stocks";

/**
 * fetchStocksFake({ delay, failRate })
 * returns Promise<array>
 */
export function fetchStocksFake({ delay = 800, failRate = 0.15 } = {}) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < failRate) {
        reject(new Error("Network error (simulated)"));
        return;
      }
      // Slightly mutate sample data to feel dynamic
      const data = sampleStocks.map(s => {
        const swing = (Math.random() - 0.5) * 0.01; // small percent change
        const capMarketLTP = +(s.capMarketLTP * (1 + swing)).toFixed(2);
        const futuresLTP = +(s.futuresLTP * (1 + swing * 0.8)).toFixed(2);
        const percentChange = +((capMarketLTP - s.capMarketLTP) / s.capMarketLTP * 100).toFixed(2);
        return { ...s, capMarketLTP, futuresLTP, percentChange, lastUpdated: new Date().toISOString() };
      });
      resolve(data);
    }, delay);
  });
}
