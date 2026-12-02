"use client";

import { buttonClass } from "../ui/Button";
import { Icon } from "../ui/Icon";

export function PrintButton({ label }: { label: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={buttonClass("primary", "text-[17px]")}>
      <Icon name="printer" />
      {label}
    </button>
  );
}
