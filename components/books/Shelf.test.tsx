import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { BookView } from "@/lib/view";
import { BookCover } from "./BookCover";
import { Bookshelf, ReadingNow } from "./Shelf";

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

  it("hides the progressbar when the book is at page 0", () => {
    render(<ReadingNow book={{ ...book, page: 0 }} locale="en" />);
    expect(screen.queryByRole("progressbar")).toBeNull();
    expect(screen.queryByText(/0%|Page 0/)).toBeNull();
  });
});

describe("Bookshelf", () => {
  const reading = (slug: string, title: string): BookView => ({ ...book, slug, title, page: 0, href: `/en/leituras/${slug}` });

  it("shows every book being read and no queue or read-list block when there are none", () => {
    render(<Bookshelf reading={[reading("a", "Book A"), reading("b", "Book B")]} read={[]} locale="en" />);
    expect(screen.getAllByText("Reading now")).toHaveLength(2);
    expect(screen.getByRole("link", { name: "Book A" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Book B" })).toBeTruthy();
    expect(screen.queryByText("Next up:")).toBeNull();
    expect(screen.queryByRole("heading", { name: "Already read" })).toBeNull();
    expect(screen.queryByRole("progressbar")).toBeNull();
  });

  it("shows the next book once and the read list when they exist", () => {
    const next: BookView = { ...book, slug: "q", title: "Queued", status: "queue" };
    const done: BookView = { ...book, slug: "r", title: "Done", status: "read" };
    render(<Bookshelf reading={[reading("a", "Book A"), reading("b", "Book B")]} next={next} read={[done]} locale="en" />);
    expect(screen.getAllByText("Next up:")).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "Already read" })).toBeTruthy();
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
