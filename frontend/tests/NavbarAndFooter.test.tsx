import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { RecognitionSection } from "@/components/RecognitionSection";
import { TestimonialsStrip } from "@/components/TestimonialsStrip";

describe("Navbar, Recognition, Testimonials, and Footer", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renders navbar items and toggles mobile drawer cleanly", () => {
    const onRequestDemo = vi.fn();
    const onSelectSupplyChain = vi.fn();

    render(
      <Navbar
        onRequestDemo={onRequestDemo}
        onSelectSupplyChain={onSelectSupplyChain}
      />
    );

    expect(screen.getByText("BlueHelm")).toBeInTheDocument();
    for (const label of [
      "Platform",
      "Modules",
      "Use Cases",
      "Pricing",
      "Resources",
      "Login",
    ]) {
      expect(screen.getByRole("link", { name: label })).toBeInTheDocument();
    }

    const menuButton = screen.getByRole("button", {
      name: /Open navigation menu/i,
    });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");
  });

  it("renders placeholder recognition and sample testimonial disclosures", () => {
    render(
      <>
        <RecognitionSection />
        <TestimonialsStrip />
      </>
    );

    expect(
      screen.getByRole("heading", {
        name: "Rated by users. Recognized by the industry.",
      })
    ).toBeInTheDocument();
    expect(screen.getByText("TODO Placeholder")).toBeInTheDocument();
    expect(
      screen.getByText(/Sample Content — Placeholder Testimonials/i)
    ).toBeInTheDocument();
  });

  it("validates newsletter email and handles duplicate 409 response", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce(
          new Response(
            JSON.stringify({
              id: "sub-1",
              status: "subscribed",
              created_at: "2026-11-26T00:00:00Z",
            }),
            { status: 201 }
          )
        )
        .mockResolvedValueOnce(
          new Response(
            JSON.stringify({
              detail: "This email is already subscribed to updates.",
            }),
            { status: 409 }
          )
        )
    );

    render(<Footer onSelectModule={vi.fn()} />);

    const input = screen.getByPlaceholderText("you@company.com");
    fireEvent.change(input, { target: { value: "bad-email" } });
    fireEvent.click(screen.getByRole("button", { name: /Subscribe/i }));
    expect(
      screen.getByText(/Please enter a valid email address\./i)
    ).toBeInTheDocument();

    fireEvent.change(input, { target: { value: "analyst@company.com" } });
    fireEvent.click(screen.getByRole("button", { name: /Subscribe/i }));
    await waitFor(() => {
      expect(
        screen.getByText(/Subscribed to BlueHelm security briefings\./i)
      ).toBeInTheDocument();
    });

    fireEvent.change(input, { target: { value: "analyst@company.com" } });
    fireEvent.click(screen.getByRole("button", { name: /Subscribe/i }));
    await waitFor(() => {
      expect(
        screen.getByText(/This email is already subscribed to updates\./i)
      ).toBeInTheDocument();
    });
  });
});
