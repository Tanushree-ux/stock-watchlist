import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import StockCard from "../components/StockCard";

test("toggle switches between View A and View B", () => {
  const s = { id: "1", symbol: "ABC", capMarketLTP: 10, futuresLTP: 20, percentChange: 0, lastUpdated: new Date().toISOString() };
  render(<StockCard stock={s} onClick={()=>{}} />);
  const toggle = screen.getByRole("button", { name: /View A|View B/ });
  // initial view is View A, show futures - cap
  expect(screen.getByText(/20.00/)).toBeInTheDocument();
  fireEvent.click(toggle);
  // now view B: cap - futures shows 10.00 and -?
  expect(screen.getByText(/10.00/)).toBeInTheDocument();
});
