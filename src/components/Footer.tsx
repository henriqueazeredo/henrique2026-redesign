import Link from "next/link";
import { SITE } from "@/data/portfolio";
import { CopyEmailButton } from "./CopyEmailButton";

export function Footer() {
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
