import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { BlueHelmLandingClient } from "@/components/BlueHelmLandingClient";
import { ModulesListResponse } from "@/types/api";

const MOCK_MODULES_RESPONSE: ModulesListResponse = {
  modules: [
    {
      id: 1,
      slug: "dark-web-monitoring",
      name: "Dark Web Monitoring",
      tagline: "Continuous intelligence across underground forums, dumps, and markets",
      description:
        "Surface leaked credentials, infostealer logs, underground forum chatter, and ransomware disclosures.",
      display_order: 1,
      is_default: true,
      features: [
        {
          id: 1,
          slug: "credential-breach-detection",
          title: "Credential breach detection",
          description:
            "Spot leaked employee and customer credentials across dark web dumps and combolists.",
          icon_name: "key",
          display_order: 1,
        },
        {
          id: 2,
          slug: "stealer-log-monitoring",
          title: "Stealer log monitoring",
          description:
            "Track infostealer output exposing your users' sessions, passwords, and cookies.",
          icon_name: "terminal",
          display_order: 2,
        },
        {
          id: 3,
          slug: "hacker-forum-monitoring",
          title: "Hacker forum monitoring",
          description:
            "Follow chatter on underground forums where your brand, assets, or data are mentioned.",
          icon_name: "forum",
          display_order: 3,
        },
        {
          id: 4,
          slug: "black-market-monitoring",
          title: "Black market monitoring",
          description:
            "Detect your data, access, and accounts offered for sale on illicit marketplaces.",
          icon_name: "market",
          display_order: 4,
        },
        {
          id: 5,
          slug: "ransomware-group-tracking",
          title: "Ransomware group tracking",
          description:
            "Get early warning when ransomware crews list victims or leak stolen data.",
          icon_name: "alert",
          display_order: 5,
        },
        {
          id: 6,
          slug: "pii-exposure-detection",
          title: "PII exposure detection",
          description:
            "Find exposed personal data before it fuels fraud and account takeover.",
          icon_name: "user-shield",
          display_order: 6,
        },
      ],
    },
    {
      id: 2,
      slug: "autonomous-exposure-management",
      name: "Autonomous Exposure Management",
      tagline: "Scout EASM continuous surface mapping",
      description: "Map internet-facing assets and prioritize exposure.",
      display_order: 2,
      is_default: false,
      features: [
        {
          id: 7,
          slug: "external-asset-discovery",
          title: "External asset discovery",
          description: "Continuously map domains and cloud-facing services.",
          icon_name: "radar",
          display_order: 1,
        },
      ],
    },
    {
      id: 3,
      slug: "brand-protection",
      name: "Brand Protection",
      tagline: "Detect spoofed domains and impersonation",
      description: "Monitor lookalike domains and external brand abuse.",
      display_order: 3,
      is_default: false,
      features: [
        {
          id: 8,
          slug: "lookalike-domain-detection",
          title: "Lookalike domain detection",
          description: "Identify suspicious typosquatting domains.",
          icon_name: "globe",
          display_order: 1,
        },
      ],
    },
    {
      id: 4,
      slug: "supply-chain-intelligence",
      name: "Supply Chain Intelligence",
      tagline: "Third-party posture and global threat intelligence",
      description: "Track vendor cyber risks and global attack trends.",
      display_order: 4,
      is_default: false,
      features: [
        {
          id: 9,
          slug: "analytics-dashboard",
          title: "Analytics dashboard",
          description:
            "Optimize your third-party risk management with the analytics board.",
          icon_name: "chart",
          display_order: 1,
        },
        {
          id: 10,
          slug: "global-news",
          title: "Global news",
          description:
            "Gain actionable insights from global cyber attack trends.",
          icon_name: "globe",
          display_order: 2,
        },
        {
          id: 11,
          slug: "third-party-companies",
          title: "Third-party companies",
          description:
            "Identify potential risks and ensure the security of your supply chain.",
          icon_name: "building",
          display_order: 3,
        },
      ],
    },
  ],
};

describe("ModuleShowcase", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        return new Response(JSON.stringify(MOCK_MODULES_RESPONSE), {
          status: 200,
        });
      })
    );
  });

  it("renders all 6 Dark Web Monitoring cards from the API by default", async () => {
    render(<BlueHelmLandingClient />);

    await waitFor(() => {
      expect(
        screen.getByRole("heading", { name: "Credential breach detection" })
      ).toBeInTheDocument();
    });

    const darkWebCards = [
      "Credential breach detection",
      "Stealer log monitoring",
      "Hacker forum monitoring",
      "Black market monitoring",
      "Ransomware group tracking",
      "PII exposure detection",
    ];
    for (const cardTitle of darkWebCards) {
      expect(
        screen.getByRole("heading", { name: cardTitle })
      ).toBeInTheDocument();
    }
  });

  it("switches to Supply Chain Intelligence via tab click and keyboard arrow", async () => {
    render(<BlueHelmLandingClient />);

    const darkWebTab = await screen.findByRole("tab", {
      name: /Dark Web Monitoring/i,
    });
    expect(darkWebTab).toHaveAttribute("aria-selected", "true");

    fireEvent.keyDown(darkWebTab, { key: "ArrowDown" });
    await waitFor(() => {
      expect(
        screen.getByRole("heading", { name: "External asset discovery" })
      ).toBeInTheDocument();
    });

    const supplyChainTab = screen.getByRole("tab", {
      name: /Supply Chain Intelligence/i,
    });
    fireEvent.click(supplyChainTab);

    expect(supplyChainTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByRole("heading", { name: "Analytics dashboard" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Global news" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Third-party companies" })
    ).toBeInTheDocument();
  });
});
