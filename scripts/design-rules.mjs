export const rules = [
  { re: /#[0-9a-fA-F]{3,8}\b/g, msg: "loose hex color (use a token)" },
  { re: /box-shadow(?!:\s*none)|\bshadow-[a-z]|drop-shadow/g, msg: "shadow (the design is flat)" },
  { re: /gradient/gi, msg: "gradient (the design is flat)" },
  { re: /\b(?:bg|text|border|fill|stroke|outline)-(?:white|black|gray|slate|zinc|red|blue|green|yellow)-?\d*\b(?![-\w])/g, msg: "default Tailwind color (use a token)" },
];

export function findViolations(source) {
  const found = [];
  source.split("\n").forEach((line, i) => {
    for (const { re, msg } of rules) {
      for (const m of line.matchAll(re)) found.push({ line: i + 1, msg, match: m[0] });
    }
  });
  return found;
}
