import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders name, role and live projects", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    /Vitor\s*Latorraca/
  );
  expect(
    screen.getAllByText(/IT Business Systems Analyst/i).length
  ).toBeGreaterThan(0);
  expect(screen.getByText("Tribuna")).toBeInTheDocument();
  expect(screen.getByText("Tribune")).toBeInTheDocument();
  expect(screen.getByText("Kinton Loyalty")).toBeInTheDocument();
  expect(screen.getByText("Kinton Manager")).toBeInTheDocument();
});
