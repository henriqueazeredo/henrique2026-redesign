"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/data/portfolio";
import { CopyEmailButton } from "./CopyEmailButton";

export function Footer() {
  const pathname = usePathname();

  // Gionatan-style locked 100dvh Creative Space has no footer at rest
  if (pathname === "/") return null;

  return (
    <footer className="site-footer">
      <p className="site-footer__copy">
        {SITE.name} © {SITE.year} — All Rights Reserved
      </p>
      <div className="site-footer__links">
        <span>{SITE.location}</span>
        <span>·</span>
        <CopyEmailButton />
        <span>·</span>
        <Link href="/projects">Projects</Link>
        <span>·</span>
        <Link href="/about">About</Link>
      </div>
    </footer>
  );
}
