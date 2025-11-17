import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "../pages/Home.jsx";

describe("Home page", () => {
  it("renders the hero text and main buttons", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    // Checking if hero text exists
    expect(
      screen.getByText(/I build full-stack Web and cloud-backed Applications./i)
    ).toBeTruthy();

    // Checking if main buttons exist
    expect(screen.getByText(/View Projects/i)).toBeTruthy();
    expect(screen.getByText(/More about me/i)).toBeTruthy();
  });
});
