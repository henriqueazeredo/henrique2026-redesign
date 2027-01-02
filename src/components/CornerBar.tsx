"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/data/portfolio";

export function CornerBar() {
  const [time, setTime] = useState<string>("--:--:--");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("pt-PT", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
          timeZone: SITE.timezone,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime("12:00:00");
      }
    };

    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  return (
    <div className="bg-corner-bar">
      <div className="bg-geo" aria-label={`Location and local time: ${SITE.location}, ${time}`}>
        <span>{SITE.location}</span>
        <span>{time}</span>
      </div>

      <nav className="bg-socials" aria-label="Social links">
        <a
          href="https://x.com/henriqueazer"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-socials__link"
        >
          X
        </a>
        <span className="bg-socials__sep" aria-hidden="true">
          |
        </span>
        <a
          href="https://www.linkedin.com/in/henriqueazeredo/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-socials__link"
        >
          LinkedIn
        </a>
        <span className="bg-socials__sep" aria-hidden="true">
          |
        </span>
        <button
          type="button"
          onClick={handleCopyEmail}
          className="bg-socials__link"
          title={SITE.email}
          aria-label="Copy email address"
        >
          {copied ? "Copied ✓" : "Email"}
        </button>
      </nav>
    </div>
  );
}
