import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CopyEmailButton } from "./CopyEmailButton";

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("CopyEmailButton", () => {
  it("copies the email and confirms, then goes back to the label", async () => {
    vi.useFakeTimers();
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });

    render(<CopyEmailButton email="me@example.com" label="Copiar e-mail" copiedLabel="E-mail copiado!" />);
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /Copiar e-mail/ }));
    });

    expect(writeText).toHaveBeenCalledWith("me@example.com");
    expect(screen.getByText("E-mail copiado!").getAttribute("aria-live")).toBe("polite");

    act(() => {
      vi.advanceTimersByTime(2500);
    });
    expect(screen.getByText("Copiar e-mail")).toBeTruthy();
  });

  it("keeps the label when the clipboard is unavailable", async () => {
    vi.stubGlobal("navigator", { clipboard: { writeText: vi.fn().mockRejectedValue(new Error("denied")) } });
    const location = { href: "" };
    vi.stubGlobal("location", location);
    Object.defineProperty(window, "location", { value: location, configurable: true });

    render(<CopyEmailButton email="me@example.com" label="Copiar e-mail" copiedLabel="E-mail copiado!" />);
    await act(async () => {
      fireEvent.click(screen.getByRole("button"));
    });

    expect(screen.getByText("Copiar e-mail")).toBeTruthy();
    expect(location.href).toBe("mailto:me@example.com");
  });
});
