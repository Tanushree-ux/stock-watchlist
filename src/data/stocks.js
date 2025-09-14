const now = () => new Date().toISOString();

const sampleStocks = [
  { id:"1", symbol:"RELIANCE", capMarketLTP:2450.75, futuresLTP:2448.30, percentChange:0.28, lastUpdated: now(), image: "reliance.jpg" },
  { id:"2", symbol:"TCS", capMarketLTP:3400.50, futuresLTP:3402.10, percentChange:-0.06, lastUpdated: now(), image: "tcs.jpg" },
  { id:"3", symbol:"INFY", capMarketLTP:1780.10, futuresLTP:1782.50, percentChange:0.12, lastUpdated: now(), image: "infy.png" },
  { id:"4", symbol:"HDFCBANK", capMarketLTP:1500.20, futuresLTP:1501.00, percentChange:-0.08, lastUpdated: now(), image: "hdfc.png" },
  { id:"5", symbol:"ICICIBANK", capMarketLTP:980.10, futuresLTP:982.00, percentChange:0.45, lastUpdated: now(), image: "icici.png" },

  { id:"6", symbol:"HINDUNILVR", capMarketLTP:2400.00, futuresLTP:2395.50, percentChange:-0.32, lastUpdated: now(), image: "hul.png" },
  { id:"7", symbol:"LT", capMarketLTP:2200.30, futuresLTP:2198.00, percentChange:0.15, lastUpdated: now(), image: "lt.jpg" },
  { id:"8", symbol:"AXISBANK", capMarketLTP:820.40, futuresLTP:821.30, percentChange:-0.22, lastUpdated: now(), image: "axis.png" },
  { id:"9", symbol:"KOTAKBANK", capMarketLTP:1840.00, futuresLTP:1838.10, percentChange:0.05, lastUpdated: now(), image: "kotak.png" },
  { id:"10", symbol:"SBIN", capMarketLTP:530.10, futuresLTP:531.00, percentChange:0.88, lastUpdated: now(), image: "sbi.png" },

  { id:"11", symbol:"MARUTI", capMarketLTP:9200.55, futuresLTP:9195.10, percentChange:-0.12, lastUpdated: now(), image: "maruti.jpg" },
  { id:"12", symbol:"BHARTIARTL", capMarketLTP:650.20, futuresLTP:649.00, percentChange:0.38, lastUpdated: now(), image: "Bharti_Airtel_Logo.svg" },
  { id:"13", symbol:"TATAMOTORS", capMarketLTP:520.00, futuresLTP:521.40, percentChange:-0.55, lastUpdated: now(), image: "tata.png" },
  { id:"14", symbol:"POWERGRID", capMarketLTP:230.10, futuresLTP:230.00, percentChange:0.02, lastUpdated: now(), image: "powergrid.png" },
  { id:"15", symbol:"IOC", capMarketLTP:110.40, futuresLTP:110.30, percentChange:-0.01, lastUpdated: now(), image: "indianoil.png" },

  { id:"16", symbol:"ONGC", capMarketLTP:150.10, futuresLTP:150.50, percentChange:0.20, lastUpdated: now(), image: "ongc.png" },
  { id:"17", symbol:"ULTRACEMCO", capMarketLTP:7800.40, futuresLTP:7810.00, percentChange:0.70, lastUpdated: now(), image: "ultratech.png" },
  { id:"18", symbol:"BAJAJ-AUTO", capMarketLTP:7250.10, futuresLTP:7240.00, percentChange:-0.30, lastUpdated: now(), image: "Bajaj-Logo.png" },
];

export default sampleStocks;
