import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { load } from "@/lib/content";
import { locales } from "@/lib/i18n";
import { CvSheet } from "./CvSheet";

const { record, brag, updated } = load();

describe("CvSheet", () => {
  for (const locale of locales) {
    it(`renders the real record as an A4 sheet (${locale})`, () => {
      const { container } = render(<CvSheet record={record} brag={brag} locale={locale} updated={updated} />);
      const sheet = container.querySelector(".cv-sheet");
      expect(sheet?.className).toContain("h-[1123px]");
      expect(sheet?.className).toContain("w-[794px]");
      expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(record.profile.name);
    });

    it(`caps the bullets per job so the sheet fits one page (${locale})`, () => {
      const caps = locale === "en" ? [3, 3, 2] : [2, 1, 1];
      const { container } = render(<CvSheet record={record} brag={brag} locale={locale} updated={updated} />);
      const lists = container.querySelectorAll("ul");
      expect(lists).toHaveLength(record.experience.length);
      lists.forEach((ul, i) => {
        expect(ul.children.length).toBeLessThanOrEqual(caps[i] ?? 1);
        expect(ul.children.length).toBeGreaterThan(0);
      });
    });
  }

  it("writes the bullets in the page language", () => {
    const { container } = render(<CvSheet record={record} brag={brag} locale="pt" updated={updated} />);
    const first = container.querySelector("ul li")?.textContent;
    const ref = record.experience[0]?.highlights[0];
    const entry = ref ? brag.get(ref) : undefined;
    expect(first).toBe(entry?.pt ?? entry?.title);
  });
});
