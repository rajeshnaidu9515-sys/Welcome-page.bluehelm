import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PricingSection } from "@/components/PricingSection";
import { PRICING_PLANS } from "@/config/pricing";

describe("PricingSection", () => {
  it("renders all pricing plans with monthly and annual toggle", () => {
    const onSelectPlan = vi.fn();
    const onRequestCustom = vi.fn();

    render(
      <PricingSection
        onSelectPlan={onSelectPlan}
        onRequestCustom={onRequestCustom}
      />
    );

    expect(screen.getByText("Predictable Security Intelligence Plans")).toBeInTheDocument();

    // Default is annual ($199 for Starter)
    expect(screen.getByText("$199")).toBeInTheDocument();

    // Toggle to monthly ($249 for Starter)
    fireEvent.click(screen.getByRole("button", { name: /Monthly billing/i }));
    expect(screen.getByText("$249")).toBeInTheDocument();

    // Select Pro plan
    const proBtn = screen.getByRole("button", { name: /Get Started with Pro/i });
    fireEvent.click(proBtn);
    expect(onSelectPlan).toHaveBeenCalledWith(
      expect.objectContaining({ id: "pro" }),
      "monthly"
    );
  });
});
