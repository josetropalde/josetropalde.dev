import { Star } from "../ui/Icon";

export function HeroComposition({
  name,
  focus,
  mood,
}: {
  name: string;
  focus: string[];
  mood: string;
}) {
  const str = (v: string) => <span className="text-green-mid">&quot;{v}&quot;</span>;
  return (
    <div className="relative h-[480px] min-w-0 max-w-[540px] flex-[1_1_420px] max-sm:h-[400px]" aria-hidden="true">
      <div className="absolute left-0 top-9 h-[300px] w-[72%] rounded-[36px] bg-green-pastel" />
      <div className="absolute right-[10%] top-0 size-[190px] rotate-45 rounded-card-sm bg-yellow-mid max-sm:size-[140px]" />
      <div className="absolute bottom-[30px] right-0 size-[200px] rounded-full bg-blue-mid max-sm:size-[150px]" />
      <div className="absolute left-[58%] top-[250px] size-16 rounded-[18px] bg-green-strong" />
      <Star className="absolute left-[6%] top-0 text-blue-strong" />
      <div className="absolute bottom-0 left-[6%] w-[min(360px,88%)] rounded-[20px] bg-ink px-6 py-[22px] font-mono text-label leading-[1.75] text-on-dark-code">
        <div className="mb-3.5 flex gap-[7px]">
          <span className="block size-[11px] rounded-full bg-green-mid" />
          <span className="block size-[11px] rounded-full bg-yellow-mid" />
          <span className="block size-[11px] rounded-full bg-blue-mid" />
        </div>
        <div>
          <span className="text-blue-mid">const</span> dev = {"{"}
        </div>
        <div className="pl-5">nome: {str(name)},</div>
        <div className="pl-5">
          foco: [
          {focus.map((f, i) => (
            <span key={f}>
              {str(f)}
              {i < focus.length - 1 && ", "}
            </span>
          ))}
          ],
        </div>
        <div className="pl-5">humor: {str(mood)},</div>
        <div className="pl-5">
          disponivel: <span className="text-yellow-mid">true</span>
        </div>
        <div>{"};"}</div>
      </div>
    </div>
  );
}
