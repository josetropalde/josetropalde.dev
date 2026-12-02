import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ButtonLink, buttonClass } from "./Button";

describe("ButtonLink", () => {
  it("renders internal routes as links", () => {
    render(<ButtonLink href="/pt/projetos">Ver projetos</ButtonLink>);
    const a = screen.getByRole("link", { name: "Ver projetos" });
    expect(a.getAttribute("href")).toBe("/pt/projetos");
  });

  it("renders external, mailto and PDF targets as plain anchors", () => {
    render(
      <>
        <ButtonLink href="https://github.com/x">GitHub</ButtonLink>
        <ButtonLink href="mailto:a@b.c">Email</ButtonLink>
        <ButtonLink href="/cv.pdf" download>
          PDF
        </ButtonLink>
      </>,
    );
    expect(screen.getByRole("link", { name: "GitHub" }).getAttribute("href")).toBe("https://github.com/x");
    expect(screen.getByRole("link", { name: "Email" }).getAttribute("href")).toBe("mailto:a@b.c");
    expect(screen.getByRole("link", { name: "PDF" }).hasAttribute("download")).toBe(true);
  });

  it("hides icons from assistive tech", () => {
    const { container } = render(
      <ButtonLink href="/x" icon="download" arrow>
        Go
      </ButtonLink>,
    );
    const svgs = container.querySelectorAll("svg");
    expect(svgs).toHaveLength(2);
    svgs.forEach((s) => expect(s.getAttribute("aria-hidden")).toBe("true"));
  });
});

describe("buttonClass", () => {
  it("keeps the 52px touch target on every variant", () => {
    for (const v of ["primary", "secondary", "outline", "outline-dark"] as const) expect(buttonClass(v)).toContain("min-h-[52px]");
  });

  it("appends extra classes", () => {
    expect(buttonClass("primary", "w-full")).toMatch(/w-full$/);
  });
});
