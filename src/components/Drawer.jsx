import React from "react";
import {
  LineChart as ReLineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { FiX } from "react-icons/fi";

// Generate chart points so that the last point is capMarketLTP and the total change matches percentChange
function generateMatchingPoints(capMarketLTP, percentChange, length = 30) {
  if (typeof capMarketLTP !== "number" || typeof percentChange !== "number") return [];
  // Calculate the starting price based on percentChange
  const startPrice = capMarketLTP / (1 + percentChange / 100);
  // Generate a smooth transition from startPrice to capMarketLTP
  return Array.from({ length }, (_, i) => {
    const t = i / (length - 1);
    // Linear interpolation + a little sine wave for realism
    const base = startPrice + (capMarketLTP - startPrice) * t;
    const wave = Math.sin(i / 3) * (capMarketLTP * 0.005);
    return base + wave;
  });
}

export default function Drawer({ stock, onClose }) {
  if (!stock) return null;

  // Generate chart data that matches the percent change
  const points = generateMatchingPoints(stock.capMarketLTP, stock.percentChange);
  const chartData = points.map((y, i) => ({ name: i + 1, value: y }));

  // Dynamically import the logo
  let stockImg;
  try {
    stockImg = require(`../assets/images/${stock.image}`);
  } catch {
    stockImg = require("../assets/images/default.jpg");
  }
  const isFav = localStorage.getItem(`fav_${stock.symbol}`) === "1";
  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="drawer" onClick={e => e.stopPropagation()}>
        <div className="drawer-head">
          <div className="drawer-title">
            <img
              src={stockImg}
              alt={stock.symbol}
              className="drawer-logo-img"
            />
            <div>
              <h2 className="drawer-stock-title">{stock.symbol}</h2>
              <p className="muted drawer-stock-subtitle">
                Cap: {stock.capMarketLTP?.toFixed(2)} · Futures: {stock.futuresLTP?.toFixed(2)}
              </p>
            </div>
          </div>
          <button
            className="icon-btn close-btn"
            title="Close Drawer"
            onClick={onClose}
            aria-label="Close"
          >
            <FiX />
          </button>
        </div>

        <div className="drawer-chart my-3 pb-2">
          <ResponsiveContainer width="100%" height={200}>
            <ReLineChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis domain={["auto", "auto"]} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#007bff"
                strokeWidth={2}
                dot={false}
              />
            </ReLineChart>
          </ResponsiveContainer>
        </div>

        <div className="drawer-details">
          <ul>
            <li><strong>Symbol:</strong> {stock.symbol}</li>
            <li><strong>Cap Market LTP:</strong> ₹{stock.capMarketLTP?.toFixed(2)}</li>
            <li><strong>Futures LTP:</strong> ₹{stock.futuresLTP?.toFixed(2)}</li>
            <li><strong>Change:</strong> {stock.percentChange > 0 ? "+" : ""}{stock.percentChange?.toFixed(2)}%</li>
            <li><strong>Last Updated:</strong> {new Date(stock.lastUpdated).toLocaleString()}</li>
          </ul>
        </div>
        <div className="drawer-footer">
          {isFav && (
            <div className="drawer-favorite">
              <p className="text-yellow-400 font-semibold text-center mt-3">
                ★ Favourite
              </p>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}