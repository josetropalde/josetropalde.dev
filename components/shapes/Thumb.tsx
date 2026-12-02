import { family, type Family } from "@/lib/family";

export function Thumb({ tone, className = "h-[220px]" }: { tone: Family; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${family[tone].bg} ${className}`} aria-hidden="true">
      {tone === "green" && (
        <>
          <div className="absolute left-8 top-10 h-[150px] w-[58%] rounded-control bg-surface" />
          <div className="absolute left-[52px] top-16 h-3 w-[30%] rounded-md bg-green-mid" />
          <div className="absolute left-[52px] top-[88px] h-3 w-[42%] rounded-md bg-green-pastel" />
          <div className="absolute -bottom-[30px] -right-5 size-[150px] rounded-full bg-green-strong" />
        </>
      )}
      {tone === "yellow" && (
        <>
          <div className="absolute left-1/2 top-1/2 -ml-[60px] -mt-[60px] size-[120px] rotate-45 rounded-[20px] bg-yellow-mid" />
          <div className="absolute bottom-7 left-7 size-[76px] rounded-[22px] bg-ink" />
          <div className="absolute right-[30px] top-[30px] size-12 rounded-full bg-surface" />
        </>
      )}
      {tone === "blue" && (
        <>
          <div className="absolute bottom-[30px] left-[30px] h-[60px] w-[34px] rounded-[10px] bg-blue-mid" />
          <div className="absolute bottom-[30px] left-[76px] h-[100px] w-[34px] rounded-[10px] bg-blue-mid" />
          <div className="absolute bottom-[30px] left-[122px] h-[140px] w-[34px] rounded-[10px] bg-blue-strong" />
          <div className="absolute right-9 top-9 size-[90px] rounded-full bg-yellow-mid" />
        </>
      )}
      {tone === "neutral" && (
        <>
          <div className="absolute left-8 top-9 size-[120px] rounded-full bg-ink" />
          <div className="absolute bottom-8 right-8 size-[72px] rounded-[20px] bg-surface" />
        </>
      )}
    </div>
  );
}

export function MiniThumb({ tone }: { tone: Family }) {
  return (
    <span className={`relative block size-[88px] flex-none overflow-hidden rounded-[18px] ${family[tone].bg}`} aria-hidden="true">
      {tone === "blue" ? (
        <span className="absolute left-6 top-6 block size-10 rotate-45 rounded-lg bg-blue-strong" />
      ) : tone === "yellow" ? (
        <span className="absolute left-6 top-6 block size-10 rotate-45 rounded-lg bg-yellow-mid" />
      ) : (
        <span className={`absolute -bottom-3 -right-3 block size-14 rounded-full ${family[tone].strong}`} />
      )}
    </span>
  );
}

export function HeroArt({ tone, label }: { tone: Family; label: string }) {
  return (
    <div
      className={`relative h-[clamp(280px,40vw,520px)] overflow-hidden rounded-block ${family[tone].bg}`}
      role="img"
      aria-label={label}
    >
      <div className="absolute left-[8%] top-[12%] h-[76%] w-[64%] rounded-card-sm bg-surface" />
      <div className={`absolute left-[12%] top-[20%] h-4 w-[22%] rounded-lg ${family[tone].mid}`} />
      <div className={`absolute left-[12%] top-[28%] h-4 w-[38%] rounded-lg ${family[tone].bg}`} />
      <div className="absolute left-[12%] top-[42%] h-[34%] w-[24%] rounded-control bg-yellow-pastel" />
      <div className="absolute left-[39%] top-[42%] h-[34%] w-[29%] rounded-control bg-blue-pastel" />
      <div className={`absolute -bottom-20 -right-[60px] size-[340px] rounded-full ${family[tone].strong}`} />
      <div className="absolute right-[12%] top-[14%] size-[90px] rotate-45 rounded-control bg-yellow-mid" />
    </div>
  );
}
