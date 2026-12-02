import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { ProjectCardData } from "../cards/ProjectCard";
import { ProjectsExplorer, type ExplorerItem } from "./ProjectsExplorer";

const card = (title: string, tone: ProjectCardData["tone"]): ProjectCardData => ({
  href: `/pt/projetos/${title}`,
  title,
  summary: `${title} summary`,
  tone,
  category: tone,
  tags: [],
});

const items: ExplorerItem[] = [
  { key: "agent", category: "ai", card: card("agent", "blue") },
  { key: "shop", category: "fullstack", card: card("shop", "green") },
  { key: "rag", category: "ai", card: card("rag", "blue") },
];

const filters = [
  { value: "all", label: "Todos" },
  { value: "ai", label: "IA" },
  { value: "fullstack", label: "Full-stack" },
  { value: "study", label: "Estudos" },
];

const labels = { group: "Filtrar", empty: "Nada aqui", featured: "Destaque", role: "Papel", stack: "Stack", cta: "Ver", caseStudy: "Caso" };

const titles = () => screen.queryAllByRole("heading").map((h) => h.textContent);

describe("ProjectsExplorer", () => {
  it("starts on 'all' with the first project featured", () => {
    render(<ProjectsExplorer items={items} filters={filters} labels={labels} />);
    expect(screen.getByRole("button", { name: "Todos" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("Destaque")).toBeTruthy();
    expect(titles()).toEqual(["agent", "shop", "rag"]);
  });

  it("filters by category and updates aria-pressed", () => {
    render(<ProjectsExplorer items={items} filters={filters} labels={labels} />);
    fireEvent.click(screen.getByRole("button", { name: "IA" }));
    expect(screen.getByRole("button", { name: "IA" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: "Todos" }).getAttribute("aria-pressed")).toBe("false");
    expect(titles()).toEqual(["agent", "rag"]);
    expect(screen.queryByText("Destaque")).toBeNull();
  });

  it("shows the empty message for a category with no projects", () => {
    render(<ProjectsExplorer items={items} filters={filters} labels={labels} />);
    fireEvent.click(screen.getByRole("button", { name: "Estudos" }));
    expect(titles()).toEqual([]);
    expect(screen.getByText("Nada aqui")).toBeTruthy();
  });

  it("groups the filters for assistive tech", () => {
    render(<ProjectsExplorer items={items} filters={filters} labels={labels} />);
    expect(within(screen.getByRole("group", { name: "Filtrar" })).getAllByRole("button")).toHaveLength(4);
  });
});
