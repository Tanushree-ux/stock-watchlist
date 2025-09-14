import React, { useEffect, useState, useCallback } from "react";
import { fetchStocksFake } from "./services/api";
import WatchlistGrid from "./components/WatchlistGrid";
import SearchSortBar from "./components/SearchSortBar";
import Drawer from "./components/Drawer";
import LoadingSkeleton from "./components/LoadingSkeleton";
import "./App.css";

export default function App() {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState(null);
  const [sortDirection, setSortDirection] = useState("desc");
  const [selectedStock, setSelectedStock] = useState(null);
  const [, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 10000);
    return () => clearInterval(id);
  }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchStocksFake({ delay: 700, failRate: 0.10 });
      setStocks(data);
    } catch (err) {
      setError(err.message || "Failed to fetch");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  // Periodic refresh every 10s
  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 10000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="brand">
          <div className="logo">SW</div>
          <div>
            <h1>Stock Watchlist</h1>
            <p className="subtitle">Live-like demo — beautiful & responsive</p>
          </div>
        </div>

        <div className="header-actions text-white">
          <button className="btn primary" title="Refresh the stock data" onClick={loadData}>Refresh</button>
        </div>
      </header>

      <SearchSortBar
        query={query}
        onQueryChange={setQuery}
        sortBy={sortBy}
        setSortBy={setSortBy}
        sortDirection={sortDirection}
        setSortDirection={setSortDirection}
      />

      <main>
        {loading ? (
          <LoadingSkeleton rows={2} cols={6} />
        ) : error ? (
          <div className="error-box mt-5">
            <p>{error}</p>
            <button className="btn retry-btn" onClick={loadData}>Retry</button>
          </div>
        ) : (
          <WatchlistGrid
            stocks={stocks}
            query={query}
            sortBy={sortBy}
            sortDirection={sortDirection}
            onCardClick={setSelectedStock}
          />
        )}
      </main>

      <Drawer stock={selectedStock} onClose={() => setSelectedStock(null)} />
    </div>
  );
}
