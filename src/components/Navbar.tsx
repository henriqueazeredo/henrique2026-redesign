"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE } from "@/data/portfolio";

const NAV_ITEMS = [
  { href: "/", label: "Home", num: "1" },
  { href: "/projects", label: "Projects", num: "2" },
  { href: "/about", label: "About", num: "3" },
];

export function Navbar() {
  const pathname = usePathname();
  const [time, setTime] = useState<string>("--:--");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("pt-PT", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: SITE.timezone,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime("15:30");
      }
    };

    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  if (pathname.startsWith("/projects/")) {
    return null;
  }

  return (
    <header className="gn-header">
      <Link href="/" className="gn-brand-name">
        {SITE.name}
      </Link>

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
              <span className="gn-pill__label">{item.label}</span>
              <span className="gn-pill__sup">{item.num}</span>
            </Link>
          );
        })}
      </nav>

      <div className="gn-location-time" aria-label={`Porto local time: ${time}`}>
        Porto · {time}
      </div>
    </header>
  );
}
