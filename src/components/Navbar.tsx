"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROJECTS, SHOTS, SITE } from "@/data/portfolio";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects", count: PROJECTS.length },
  { href: "/shots", label: "Shots", count: SHOTS.length },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  if (pathname.startsWith("/projects/")) {
    return null;
  }

  return (
    <header className="gn-header">
      <div className="bg-identity">
        <Link href="/" className="bg-identity__name">
          {SITE.name}
        </Link>
        <span className="bg-identity__role">Designer.</span>
      </div>

      <nav className="gn-nav" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`gn-pill${active ? " is-active" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <span>{item.label}</span>
              {typeof item.count === "number" && (
                <span className="gn-pill__count">{item.count}</span>
              )}
            </Link>
          );
        })}
      </nav>

      <div aria-hidden="true" />
    </header>
  );
}
