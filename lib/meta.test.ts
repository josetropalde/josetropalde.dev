import { describe, expect, it } from "vitest";
import { pageMetadata } from "./meta";

describe("pageMetadata", () => {
  it("sets canonical and alternates for both languages", () => {
    const m = pageMetadata("pt", "/sobre", "Sobre", "Quem sou");
    expect(m.title).toBe("Sobre");
    expect(m.description).toBe("Quem sou");
    expect(m.alternates).toEqual({ canonical: "/pt/sobre", languages: { en: "/en/sobre", "pt-BR": "/pt/sobre" } });
    expect(m.openGraph).toMatchObject({ url: "/pt/sobre", title: "Sobre" });
  });

  it("handles the home page", () => {
    expect(pageMetadata("en", "", "Home").alternates?.canonical).toBe("/en");
  });
});
