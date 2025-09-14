// src/__tests__/StockCard.test.jsx
import React from "react";
import { render, screen } from "@testing-library/react";
import StockCard from "../components/StockCard";

const sample = {
  id: "1", symbol: "RELIANCE", capMarketLTP: 100, futuresLTP: 105, percentChange: 2.5, lastUpdated: new Date().toISOString()
};

test("renders card with symbol and prices", () => {
  render(<StockCard stock={sample} onClick={()=>{}} />);
  expect(screen.getByText(/RELIANCE/)).toBeInTheDocument();
  expect(screen.getByText(/105.00/)).toBeInTheDocument(); // view default shows futures then cap
  // Option B: use regex that ignores spaces
expect(screen.getByText(/\+\s*2.50\s*%/)).toBeInTheDocument();

});
