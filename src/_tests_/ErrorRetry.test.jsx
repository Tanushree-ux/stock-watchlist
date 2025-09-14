import { render, screen, waitFor } from "@testing-library/react";
import App from "../App";

test("renders stock data successfully", async () => {
  render(<App />);

  // Wait for stock grid to load
  await waitFor(() => {
    const items = screen.getAllByRole("listitem");
    expect(items.length).toBeGreaterThan(0);
    expect(screen.getByText(/RELIANCE/i)).toBeInTheDocument();
  });
});
