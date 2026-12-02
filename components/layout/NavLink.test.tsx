import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LangSwitch, NavLink } from "./NavLink";

const nav = vi.hoisted(() => ({ pathname: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => nav.pathname }));

beforeEach(() => {
  nav.pathname = "/";
});

describe("NavLink", () => {
  const link = () =>
    render(
      <NavLink href="/pt/projetos" className="base" activeClassName="on">
        Projetos
      </NavLink>,
    );

  it("marks the current page", () => {
    nav.pathname = "/pt/projetos";
    link();
    const a = screen.getByRole("link");
    expect(a.getAttribute("aria-current")).toBe("page");
    expect(a.className).toContain("on");
  });

  it("stays active on child routes", () => {
    nav.pathname = "/pt/projetos/ai-harness";
    link();
    expect(screen.getByRole("link").getAttribute("aria-current")).toBe("page");
  });

  it("is not active on other pages, even with a shared prefix", () => {
    nav.pathname = "/pt/projetos-antigos";
    link();
    expect(screen.getByRole("link").hasAttribute("aria-current")).toBe(false);
  });
});

describe("LangSwitch", () => {
  const sw = () =>
    render(<LangSwitch from="pt" to="en" label="View in English" short="EN" hrefLang="en" className="" />);

  it("keeps the current page when switching language", () => {
    nav.pathname = "/pt/sobre";
    sw();
    const a = screen.getByRole("link", { name: "View in English" });
    expect(a.getAttribute("href")).toBe("/en/sobre");
    expect(a.getAttribute("hreflang")).toBe("en");
  });

  it("switches the home page", () => {
    nav.pathname = "/pt";
    sw();
    expect(screen.getByRole("link").getAttribute("href")).toBe("/en");
  });

  it("only replaces the locale prefix", () => {
    nav.pathname = "/pt/leituras/pt-book";
    sw();
    expect(screen.getByRole("link").getAttribute("href")).toBe("/en/leituras/pt-book");
  });
});
