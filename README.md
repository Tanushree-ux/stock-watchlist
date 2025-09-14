# 📊 Stock Watchlist

This project is a **React-based Stock Watchlist application** that allows users to:  
- View live-like stock data (simulated API).  
- Search and sort stocks.  
- Mark favorites (persisted via localStorage).  
- View details with charts in a drawer.  
- Handle simulated network errors gracefully.  

The project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

---

## 🚀 Getting Started

In the project directory, you can run:

### `npm start`

Runs the app in development mode.  
Open [http://localhost:3000](http://localhost:3000) in your browser.  

The page reloads automatically if you make edits.  
Lint errors (if any) will appear in the console.

### `npm test`

Launches the test runner in interactive watch mode.  
Tests include unit tests for StockCard, Toggle, and Error handling.  

### `npm run build`

Builds the app for production in the `build` folder.  
It bundles React in production mode and optimizes performance.  

The build is minified and filenames include content hashes.  
Your app is ready for deployment.  

### `npm run eject`

⚠️ **Warning**: This is a one-way operation. Once you eject, you cannot go back.  
Ejecting copies configuration files (Webpack, Babel, ESLint, etc.) into your project for full control.  
You usually won’t need this for small/medium projects.

---

## ❓ Clarifying Questions Asked Before Starting

1. Should stock data come from a **real API** or is a **simulated API** sufficient?  
2. Should favorites persist across sessions (localStorage/DB)?  
3. What’s the minimum device support — **desktop only or mobile-first**?  
4. Should search/sort be client-only or integrated with an API?  
5. How should network failures be handled — **retry button or auto-retry**?  

### ✅ Assumptions
- A simulated API with random fluctuations (`fetchStocksFake`) is acceptable.  
- Favorites are persisted in **localStorage**.  
- App is responsive (1–6 columns grid).  
- Search, sort, and filter run on the **client-side**.  
- Failures show an **error message with Retry** button.  

---

## ✨ Features Implemented

- 🔎 **Search bar** to filter by stock name/symbol.  
- 📊 **Sorting** (by % change, market cap, futures).  
- ⭐ **Favorites** toggle, persisted in localStorage.  
- 📈 **Drawer with chart** for stock details.  
- ♻️ **Refresh button** to re-fetch simulated data.  
- ⚠️ **Error handling** with retry option.  
- 📱 **Responsive design** — 1 to 6 columns.  
- ✅ **Unit tests** for critical components.  

---

## ⚖️ Trade-offs / Next Steps

- Currently uses **fake API** → can integrate real stock market API.  
- **Charts** are simulated → can upgrade to real-time WebSocket-based charts.  
- **Tests** cover basics but integration tests can be expanded.  
- Favorites in **localStorage** → could be upgraded to backend persistence.  
- Styling is **custom CSS** → could migrate to Tailwind/MUI for scalability.  

---

## 📚 Learn More

- [Create React App Docs](https://facebook.github.io/create-react-app/docs/getting-started)  
- [React Docs](https://reactjs.org/)  
- [Testing Library Docs](https://testing-library.com/docs/react-testing-library/intro)  

---

## 🧪 Example Test

```javascript
// src/_tests_/StockCard.test.jsx
import { render, screen } from "@testing-library/react";
import StockCard from "../components/StockCard";

test("renders card with symbol and prices", () => {
  render(<StockCard stock={{ symbol: "RELIANCE", capMarketLTP: 100, futuresLTP: 105, percentChange: 2.5 }} />);
  expect(screen.getByText(/RELIANCE/)).toBeInTheDocument();
  expect(screen.getByText(/105/)).toBeInTheDocument();
  expect(screen.getByText(/\+?2.5%/)).toBeInTheDocument();
});
