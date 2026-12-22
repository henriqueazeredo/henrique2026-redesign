"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE } from "@/data/portfolio";

const NAV_ITEMS = [
  { href: "/", label: "Creative Space", num: "1" },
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
        setTime("14:30");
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

  return (
    <header className="site-header">
      <Link href="/" className="brand-mark" aria-label={SITE.name}>
        <img
          src={SITE.avatar}
          alt={SITE.name}
          className="brand-mark__avatar"
          width={24}
          height={24}
        />
        <span className="brand-mark__text">
          <span>HA</span>
          <span className="brand-mark__dot">.D</span>
        </span>
      </Link>

      <nav className="nav-pills" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-pill${active ? " is-active" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <span className="nav-pill__label">{item.label}</span>
              <span className="nav-pill__sup">{item.num}</span>
            </Link>
          );
        })}
      </nav>

      <div className="header-utility">
        <div className="clock-pill" title="Current local time in Porto, Portugal">
          <span className="clock-pill__dot" aria-hidden="true" />
          <span>Porto · {time}</span>
        </div>
      </div>
    </header>
  );
}
