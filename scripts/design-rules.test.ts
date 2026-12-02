import { describe, expect, it } from "vitest";
import { findViolations } from "./design-rules.mjs";

const msgs = (src: string) => findViolations(src).map((v) => v.msg);

describe("design rules", () => {
  it("flags loose hex colors", () => {
    expect(msgs("color: #ff0000;")).toEqual(["loose hex color (use a token)"]);
    expect(msgs('className="text-[#15233F]"')).toHaveLength(1);
  });

  it("flags shadows but allows box-shadow: none", () => {
    expect(msgs("box-shadow: 0 1px 2px x;")).toHaveLength(1);
    expect(msgs('className="shadow-lg"')).toHaveLength(1);
    expect(msgs("box-shadow: none;")).toEqual([]);
  });

  it("flags gradients", () => {
    expect(msgs("background: linear-gradient(red, blue);")).toContain("gradient (the design is flat)");
    expect(msgs('className="bg-gradient-to-r"')).toContain("gradient (the design is flat)");
  });

  it("flags default Tailwind colors but not the token utilities", () => {
    expect(msgs('className="bg-white text-gray-500"')).toHaveLength(2);
    expect(msgs('className="bg-green-pastel text-blue-text border-ink"')).toEqual([]);
  });

  it("reports the line number", () => {
    expect(findViolations("ok\nok\ncolor: #fff;")[0]).toMatchObject({ line: 3, match: "#fff" });
  });
});
