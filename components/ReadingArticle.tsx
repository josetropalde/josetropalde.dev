import type { Block } from "@/lib/content";
import type { Family } from "@/lib/family";
import { family } from "@/lib/family";

export function ReadingArticle({
  blocks,
  h2Size = "text-[32px]",
  figureTone = "blue",
  className = "",
}: {
  blocks: Block[];
  h2Size?: string;
  figureTone?: Family;
  className?: string;
}) {
  return (
    <article className={`mx-auto flex w-full flex-col gap-[22px] text-[19px] leading-[1.72] ${className}`}>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return (
              <h2 key={i} className={`mt-4 font-display font-bold leading-[1.15] tracking-title ${h2Size} max-sm:text-[28px]`}>
                {b.text}
              </h2>
            );
          case "quote":
            return (
              <blockquote
                key={i}
                className="my-2 rounded-card-sm bg-yellow-pastel px-8 py-7 font-display text-[clamp(22px,3vw,26px)] font-semibold leading-[1.35] tracking-[-0.01em] max-sm:px-6"
              >
                <p>{b.text}</p>
              </blockquote>
            );
          case "figure":
            return (
              <div
                key={i}
                role="img"
                aria-label={b.text}
                className={`flex h-[300px] items-center justify-center rounded-card-sm px-6 text-center text-small font-semibold ${family[figureTone].bg} ${family[figureTone].text}`}
              >
                {b.text}
              </div>
            );
          default:
            return <p key={i}>{b.text}</p>;
        }
      })}
    </article>
  );
}
