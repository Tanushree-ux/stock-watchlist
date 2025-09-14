import React, { useState, useEffect } from "react";
import { formatTimeAgo } from "../utils/timeAgo";
import LineChart from "./LineChart";
import { FiStar, FiChevronRight } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { generateMatchingPoints } from "../utils/chartUtils";

export default function StockCard({ stock, onClick }) {
  // Load stock image
  let stockImg;
  try {
    stockImg = require(`../assets/images/${stock.image}`);
  } catch {
    stockImg = require("../assets/images/default.jpg");
  }

  const [viewA, setViewA] = useState(true);

  // ⭐ Favorite state with localStorage persistence
  const storageKey = `fav_${stock.symbol}`; // unique key per stock
  const [isFav, setIsFav] = useState(() => {
    // Load initial value from localStorage
    return localStorage.getItem(storageKey) === "1";
  });

  // When isFav changes → save to localStorage
  useEffect(() => {
    localStorage.setItem(storageKey, isFav ? "1" : "0");
  }, [isFav, storageKey]);

  // Auto-update time every 30s
  const [, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);

  const leftVal = viewA ? stock.futuresLTP : stock.capMarketLTP;
  const rightVal = viewA ? stock.capMarketLTP : stock.futuresLTP;

  const percent =
    typeof stock.percentChange === "number"
      ? stock.percentChange
      : ((leftVal - rightVal) / (rightVal || 1)) * 100;
  const isUp = percent >= 0;

  const points = generateMatchingPoints(
    stock.capMarketLTP,
    stock.percentChange,
    10,
    stock.symbol
  );

  return (
    <div
      className="stock-card text-white"
      role="listitem"
      onClick={onClick}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter") onClick();
      }}
    >

      <div className="card-top">
        <div className="symbol">
          <div className="stock-logo mb-2">
            <img src={stockImg} alt={stock.symbol} className="stock-logo-img" />
          </div>
          <span>{stock.symbol}</span>
        </div>
        <div className="actions">
          <button
            className="icon-btn text-white"
            aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
            title={isFav ? "Remove from favorites" : "Add to favorites"}
            onClick={(e) => {
              e.stopPropagation();
              setIsFav((prev) => !prev); // toggle
            }}
          >
            {isFav ? (
              <FaStar className="text-yellow-400" />
            ) : (
              <FiStar />
            )}
          </button>
        </div>
      </div>

      <div className="card-body">
        <div className="mb-3">
          <div className="values">
            <div className="left">
              <div className="big">{leftVal?.toFixed(2)}</div>
              <div className={`percent ${isUp ? "up" : "down"}`}>
                {isUp ? "+" : ""}
                {percent?.toFixed(2)}%
              </div>
            </div>
            <div className="right">
              <div className="small-label">
                {viewA ? "Cap Market" : "Futures"}
              </div>
              <div className="small-val mb-1">{rightVal?.toFixed(2)}</div>
            </div>
          </div>
        </div>
        <div className="sparkline">
          <LineChart points={points} compact />
        </div>
      </div>

      <div className="card-footer">
        <div className="time">{formatTimeAgo(stock.lastUpdated)}</div>
        <div className="footer-actions">
          <button
            className="btn tiny text-white"
            onClick={(e) => {
              e.stopPropagation();
              setViewA((v) => !v);
            }}
          >
            {viewA ? "View A" : "View B"}
          </button>
          <FiChevronRight />
        </div>
      </div>
    </div>
  );
}
