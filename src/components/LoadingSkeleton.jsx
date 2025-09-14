import React from "react";

export default function LoadingSkeleton({ rows = 2, cols = 6 }) {
  const total = rows * cols;
  return (
    <div className="watchlist-grid">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className="stock-card skeleton text-white" aria-hidden>
          <div style={{height:10, width:80, borderRadius:6, background:"#eee", marginBottom:10}} />
          <div style={{height:20, width:120, borderRadius:6, background:"#eee", marginBottom:8}} />
          <div style={{height:10, width:60, borderRadius:6, background:"#eee"}} />
        </div>
      ))}
    </div>
  );
}
