export type Family = "green" | "yellow" | "blue" | "neutral";

type FamilyClasses = {
  bg: string;
  mid: string;
  strong: string;
  spine: string;
  text: string;
  onStrong: string;
};

export const family: Record<Family, FamilyClasses> = {
  green: {
    bg: "bg-green-pastel",
    mid: "bg-green-mid",
    strong: "bg-green-strong",
    spine: "bg-green-text",
    text: "text-green-text",
    onStrong: "text-surface",
  },
  yellow: {
    bg: "bg-yellow-pastel",
    mid: "bg-yellow-mid",
    strong: "bg-yellow-mid",
    spine: "bg-yellow-deep",
    text: "text-yellow-text",
    onStrong: "text-ink",
  },
  blue: {
    bg: "bg-blue-pastel",
    mid: "bg-blue-mid",
    strong: "bg-blue-strong",
    spine: "bg-blue-hover",
    text: "text-blue-text",
    onStrong: "text-surface",
  },
  neutral: {
    bg: "bg-neutral",
    mid: "bg-neutral-soft",
    strong: "bg-ink",
    spine: "bg-ink-soft",
    text: "text-ink-soft",
    onStrong: "text-surface",
  },
};
