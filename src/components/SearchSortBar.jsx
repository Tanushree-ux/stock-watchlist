import React from "react";
import { FiSearch } from "react-icons/fi";

export default function SearchSortBar({ query, onQueryChange, sortBy, setSortBy, sortDirection, setSortDirection }) {
  return (
    <div className="search-sort">
      <div className="search box-shadow-ui">
        <FiSearch className="icon" />
        <input className="w-100"
          aria-label="Search by symbol"
          placeholder="Search trading symbol (e.g. RELIANCE)"
          value={query}
          onChange={e => onQueryChange(e.target.value.toUpperCase())}
          title="Type to search stocks by symbol/name"
        />
      </div>

      <div className="controls-right">
        <label className="select-label">
          Sort:
          <select className="box-shadow-ui pl-2" value={sortBy || ""} onChange={e => setSortBy(e.target.value || null)} title="Sort stocks by selected criteria">
            <option value="">Default</option>
            <option value="percentChange">% Change</option>
            <option value="capMarketLTP">Capital LTP</option>
            <option value="futuresLTP">Futures LTP</option>
          </select>
        </label>

        <button className="btn small box-shadow-ui" onClick={() => setSortDirection(d => (d === "asc" ? "desc" : "asc"))} title={`Toggle sort direction (${sortDirection === "asc" ? "Ascending" : "Descending"})`}>
          {sortDirection === "asc" ? "Asc" : "Desc"}
        </button>
      </div>
    </div>
  );
}
