"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
const sections = [
  ["hero", "Home"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["awards", "Awards"],
  ["education", "Education"],
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <header
      className="portfolio-header print:hidden"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <div className="portfolio-header-inner">
        <Link
          href="/"
          className="portfolio-brand gradient-text"
          onClick={() => setOpen(false)}
        >
          GEUNHWA
        </Link>
        <nav aria-label="주 메뉴" className={open ? "is-open" : ""}>
          {sections.map(([id, label]) => (
            <Link key={id} href={`/#${id}`} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
        <button
          className="theme-switch"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          aria-label="밝은 테마와 어두운 테마 전환"
        >
          <Moon className="theme-moon" size={20} />
          <Sun className="theme-sun" size={20} />
        </button>
        <button
          className="mobile-menu-toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
    </header>
  );
}
