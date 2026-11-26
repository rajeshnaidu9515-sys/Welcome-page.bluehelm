import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FreeReportCapture } from "@/components/FreeReportCapture";

describe("FreeReportCapture", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("validates domain and email before sending network requests", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    render(<FreeReportCapture />);

    fireEvent.change(screen.getByPlaceholderText("your-company.com"), {
      target: { value: "https://invalid-url.com/path" },
    });
    fireEvent.change(screen.getByPlaceholderText("security@your-company.com"), {
      target: { value: "sec@your-company.com" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: /Get Your Free Report/i })
    );

    expect(
      screen.getByText(/Enter a valid domain such as your-company\.com/i)
    ).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();

    fireEvent.change(screen.getByPlaceholderText("your-company.com"), {
      target: { value: "your-company.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("security@your-company.com"), {
      target: { value: "not-an-email" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: /Get Your Free Report/i })
    );

    expect(
      screen.getByText(/Enter a valid work email address/i)
    ).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("submits valid report request and displays returned receipt ID", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        return new Response(
          JSON.stringify({
            id: "11111111-2222-3333-4444-555555555555",
            domain: "your-company.com",
            status: "recorded",
            created_at: "2026-11-26T00:00:00Z",
          }),
          { status: 201 }
        );
      })
    );

    render(<FreeReportCapture />);

    fireEvent.change(screen.getByPlaceholderText("your-company.com"), {
      target: { value: "your-company.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("security@your-company.com"), {
      target: { value: "sec@your-company.com" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: /Get Your Free Report/i })
    );

    await waitFor(() => {
      expect(
        screen.getByText(/Report request recorded for your-company\.com/i)
      ).toBeInTheDocument();
      expect(
        screen.getByText(/11111111-2222-3333-4444-555555555555/i)
      ).toBeInTheDocument();
    });
  });

  it("shows API error message when rate limited", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        return new Response(
          JSON.stringify({
            detail: "Too many requests. Please try again later.",
          }),
          { status: 429 }
        );
      })
    );

    render(<FreeReportCapture />);

    fireEvent.change(screen.getByPlaceholderText("your-company.com"), {
      target: { value: "your-company.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("security@your-company.com"), {
      target: { value: "sec@your-company.com" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: /Get Your Free Report/i })
    );

    await waitFor(() => {
      expect(
        screen.getByText(/Too many requests\. Please try again later\./i)
      ).toBeInTheDocument();
    });
  });
});
