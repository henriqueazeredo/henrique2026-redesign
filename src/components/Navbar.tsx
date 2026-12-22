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
  const [showTime, setShowTime] = useState(false);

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

  return (
    <header className="gn-header">
      <div className="gn-header__center">
        <Link href="/" className="gn-wordmark" aria-label={`${SITE.name} — home`}>
          <span>{SITE.monogram}</span>
          <span className="gn-wordmark__dot">.D</span>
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
      </div>

      <button
        type="button"
        className={`gn-dot-btn${showTime ? " is-open" : ""}`}
        onClick={() => setShowTime((v) => !v)}
        onMouseEnter={() => setShowTime(true)}
        onMouseLeave={() => setShowTime(false)}
        aria-label={`Porto local time: ${time}`}
        title={`Porto, PT · ${time}`}
      >
        <span className="gn-dot-btn__time">Porto · {time}</span>
        <span className="gn-dot-btn__dot" aria-hidden="true" />
      </button>
    </header>
  );
}
