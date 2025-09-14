import React, { useMemo, useState } from "react";
import StockCard from "./StockCard";

export default function WatchlistGrid({ stocks, query, sortBy, sortDirection, onCardClick }) {
  const [visibleCount, setVisibleCount] = useState(12); // Show 12 cards initially
  const MIN_COUNT = 12;

  const filtered = useMemo(() => {
    let res = stocks.slice();
    if (query) {
      res = res.filter(s => s.symbol.includes(query));
    }
    if (sortBy) {
      res.sort((a, b) => {
        const A = a[sortBy] ?? 0;
        const B = b[sortBy] ?? 0;
        return sortDirection === "asc" ? A - B : B - A;
      });
    }
    return res;
  }, [stocks, query, sortBy, sortDirection]);

  const handleLoadMore = () => setVisibleCount(c => c + 12);
  const handleLoadLess = () => setVisibleCount(c => Math.max(MIN_COUNT, c - 12));

  return (
    <div>
      <div className="watchlist-grid" role="list">
        {filtered.slice(0, visibleCount).map(stock => (
          <StockCard key={stock.id} stock={stock} onClick={() => onCardClick(stock)} />
        ))}
      </div>
      <div className="justify-content-end d-flex mt-3">
        {visibleCount < filtered.length && (
          <button className="btn primary" onClick={handleLoadMore}>
            Load More...
          </button>
        )}
        {visibleCount > MIN_COUNT && (
          <button className="btn primary" onClick={handleLoadLess}>
            Load Less...
          </button>
        )}
      </div>
    </div>
  );
}