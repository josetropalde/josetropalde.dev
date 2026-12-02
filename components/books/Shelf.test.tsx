import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { BookView } from "@/lib/view";
import { BookCover } from "./BookCover";
import { ReadingNow } from "./Shelf";

const book: BookView = {
  slug: "deep-work",
  title: "Deep Work",
  author: "Cal Newport",
  status: "reading",
  color: "yellow",
  page: 50,
  pages: 200,
  href: "/pt/leituras/deep-work",
};

describe("ReadingNow", () => {
  it("shows the progress as an accessible progressbar", () => {
    render(<ReadingNow book={book} locale="pt" />);
    const bar = screen.getByRole("progressbar", { name: "Página 50 de 200" });
    expect(bar.getAttribute("aria-valuenow")).toBe("50");
    expect(bar.getAttribute("aria-valuemax")).toBe("200");
    expect((bar.firstElementChild as HTMLElement).style.width).toBe("25%");
    expect(screen.getByRole("link", { name: "Deep Work" }).getAttribute("href")).toBe("/pt/leituras/deep-work");
  });

  it("hides the progressbar without page numbers and shows the next book", () => {
    const next: BookView = { ...book, slug: "next", title: "Next Book", author: "B", status: "queue" };
    render(<ReadingNow book={{ ...book, page: undefined }} next={next} locale="en" />);
    expect(screen.queryByRole("progressbar")).toBeNull();
    expect(screen.getByText(/Next Book/)).toBeTruthy();
  });
});

describe("BookCover", () => {
  it("is decorative without a label and an image with one", () => {
    const { container, rerender } = render(<BookCover title="X" tone="green" size="sm" />);
    expect(container.firstElementChild?.getAttribute("aria-hidden")).toBe("true");
    rerender(<BookCover title="X" tone="green" size="lg" label="Capa de X" />);
    expect(screen.getByRole("img", { name: "Capa de X" })).toBeTruthy();
  });

  it("uses the real cover when there is one", () => {
    render(<BookCover title="X" tone="green" size="md" coverUrl="https://img/x.jpg" label="Capa de X" />);
    const img = screen.getByRole("img", { name: "Capa de X" });
    expect(img.tagName).toBe("IMG");
    expect(img.getAttribute("src")).toBe("https://img/x.jpg");
  });
});
