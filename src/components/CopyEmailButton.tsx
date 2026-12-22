"use client";

import { useState } from "react";
import { SITE } from "@/data/portfolio";

interface CopyEmailButtonProps {
  className?: string;
  label?: string;
}

export function CopyEmailButton({ className, label }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  return (
    <button type="button" onClick={handleCopy} className={className}>
      {copied ? "Copied ✓" : label ?? SITE.email}
    </button>
  );
}
