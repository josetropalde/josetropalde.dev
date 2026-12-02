"use client";

import { useState } from "react";
import { buttonClass } from "../ui/Button";
import { Icon } from "../ui/Icon";

export function CopyEmailButton({ email, label, copiedLabel }: { email: string; label: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <button type="button" onClick={copy} className={buttonClass("secondary")}>
      <Icon name="copy" />
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </button>
  );
}
