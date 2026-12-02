import { describe, expect, it } from "vitest";
import { href, isLocale, locales, routes, t } from "./i18n";

function shape(v: unknown): unknown {
  if (typeof v === "function") return `fn/${v.length}`;
  if (Array.isArray(v)) return v.map(shape);
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)]));
  return typeof v;
}

function strings(v: unknown, path = ""): [string, string][] {
  if (typeof v === "string") return [[path, v]];
  if (v && typeof v === "object") return Object.entries(v).flatMap(([k, x]) => strings(x, `${path}.${k}`));
  return [];
}

describe("i18n", () => {
  it("recognizes only the supported locales", () => {
    expect(locales).toEqual(["en", "pt"]);
    expect(isLocale("pt")).toBe(true);
    expect(isLocale("es")).toBe(false);
    expect(isLocale("")).toBe(false);
  });

  it("builds locale-prefixed links", () => {
    expect(href("en")).toBe("/en");
    expect(href("pt", routes.about)).toBe("/pt/sobre");
  });

  it("keeps the Portuguese slugs for every route", () => {
    expect(routes.home).toBe("");
    for (const [k, v] of Object.entries(routes)) if (k !== "home") expect(v, k).toMatch(/^\/[a-z]+$/);
  });

  it("has the same keys and function signatures in both languages", () => {
    expect(shape(t("pt"))).toEqual(shape(t("en")));
  });

  it("has no empty or bracketed UI strings", () => {
    for (const l of locales) {
      for (const [path, s] of strings(t(l))) {
        expect(s.trim(), `${l}${path}`).not.toBe("");
        expect(s, `${l}${path}`).not.toMatch(/\[[^\]]+\]/);
      }
    }
  });

  it("formats the interpolated strings per language", () => {
    expect(t("en").about.hello("Ana")).toBe("Hi! I'm Ana.");
    expect(t("pt").about.hello("Ana")).toBe("Oi! Eu sou Ana.");
    expect(t("pt").home.pageOf(10, 200)).toBe("Página 10 de 200");
  });
});
