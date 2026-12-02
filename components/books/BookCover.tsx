import { family, type Family } from "@/lib/family";

type Size = "lg" | "md" | "sm" | "xs";

const sizes: Record<Size, { box: string; radius: string; spine: string; title: string; pad: string; shape: string }> = {
  lg: {
    box: "w-[200px] h-[296px]",
    radius: "rounded-[8px_20px_20px_8px]",
    spine: "w-3.5",
    title: "text-[24px]",
    pad: "pt-7 pr-[22px] pb-7 pl-[38px]",
    shape: "size-16",
  },
  md: {
    box: "w-[150px] h-[220px]",
    radius: "rounded-[6px_16px_16px_6px]",
    spine: "w-3",
    title: "text-[19px]",
    pad: "pt-[22px] pr-[18px] pb-[22px] pl-[30px]",
    shape: "size-11 m-[0_6px_6px_0]",
  },
  sm: { box: "w-[60px] h-[88px]", radius: "rounded-[4px_10px_10px_4px]", spine: "w-[7px]", title: "", pad: "", shape: "size-[22px]" },
  xs: { box: "w-[44px] h-[64px]", radius: "rounded-[3px_8px_8px_3px]", spine: "w-[5px]", title: "", pad: "", shape: "" },
};

const shapeOn: Record<Family, string> = {
  green: "bg-green-pastel rounded-full",
  yellow: "bg-ink rounded-[5px]",
  blue: "bg-yellow-mid rounded-lg rotate-45",
  neutral: "bg-yellow-mid rounded-full",
};

export function BookCover({
  title,
  tone,
  size,
  coverUrl,
  label,
}: {
  title: string;
  tone: Family;
  size: Size;
  coverUrl?: string;
  label?: string;
}) {
  const s = sizes[size];
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true as const };
  if (coverUrl) {
    return <img src={coverUrl} alt={label ?? ""} className={`${s.box} ${s.radius} flex-none object-cover`} />;
  }
  const big = size === "lg" || size === "md";
  return (
    <div
      {...a11y}
      className={`relative flex flex-none flex-col justify-between overflow-hidden ${s.box} ${s.radius} ${s.pad} ${family[tone].strong}`}
    >
      <span className={`absolute inset-y-0 left-0 block ${s.spine} ${family[tone].spine}`} />
      {big && (
        <span className={`font-display font-extrabold leading-[1.1] ${s.title} ${family[tone].onStrong}`}>{title}</span>
      )}
      {s.shape &&
        (big ? (
          <span className={`block self-end ${s.shape} ${shapeOn[tone]}`} />
        ) : (
          <span className={`absolute bottom-2.5 right-2.5 block ${s.shape} ${shapeOn[tone]}`} />
        ))}
    </div>
  );
}
