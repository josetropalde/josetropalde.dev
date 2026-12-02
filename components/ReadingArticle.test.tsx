import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ReadingArticle } from "./ReadingArticle";

describe("ReadingArticle", () => {
  it("renders each block type with the right element", () => {
    const { container } = render(
      <ReadingArticle
        blocks={[
          { type: "h2", text: "O desafio" },
          { type: "p", text: "Um parágrafo." },
          { type: "quote", text: "Uma citação." },
          { type: "figure", text: "Diagrama da arquitetura" },
        ]}
      />,
    );
    expect(screen.getByRole("article")).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "O desafio" })).toBeTruthy();
    expect(screen.getByText("Um parágrafo.").tagName).toBe("P");
    expect(container.querySelector("blockquote")?.textContent).toBe("Uma citação.");
    expect(screen.getByRole("img", { name: "Diagrama da arquitetura" })).toBeTruthy();
  });

  it("renders nothing but the article for an empty body", () => {
    render(<ReadingArticle blocks={[]} />);
    expect(screen.getByRole("article").childElementCount).toBe(0);
  });
});
