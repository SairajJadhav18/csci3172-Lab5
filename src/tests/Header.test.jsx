import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Header from "../components/Header.jsx";

describe("Header", () => {
  it("renders main navigation links", () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );

    expect(screen.getByText("🏠home")).toBeTruthy();
    expect(screen.getByText("ℹ️About")).toBeTruthy();
    expect(screen.getByText("📽️Projects")).toBeTruthy();
  });
});
