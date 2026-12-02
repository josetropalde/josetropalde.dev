import Link from "next/link";
import { Icon } from "./Icon";

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="inline-flex min-h-11 items-center gap-2 self-start text-small font-semibold no-underline hover:underline">
      <Icon name="arrow-left" strokeWidth={2.4} />
      {label}
    </Link>
  );
}
