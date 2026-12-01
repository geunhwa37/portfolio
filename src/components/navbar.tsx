"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
const sections = [
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Work"],
  ["contact", "Contact"],
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-15% 0px -55% 0px" },
    );
    sections.forEach(([id]) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [pathname]);
  return (
    <header className="pf-header print:hidden">
      <div className="pf-header-inner">
        <Link href="/" className="pf-logo" onClick={() => setOpen(false)}>
          geunhwa<span>®</span>
        </Link>
        <nav aria-label="주 메뉴" className={open ? "is-open" : ""}>
          {sections.map(([id, label]) => (
            <Link
              key={id}
              href={`/#${id}`}
              onClick={() => setOpen(false)}
              aria-current={active === id ? "location" : undefined}
            >
              {label}
              <span>↗</span>
            </Link>
          ))}
        </nav>
        <div className="pf-header-actions">
          <button
            type="button"
            className="pf-theme-button"
            aria-label="밝은 테마와 어두운 테마 전환"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
          >
            <Sun size={18} className="pf-sun" />
            <Moon size={18} className="pf-moon" />
          </button>
          <Link href="/print" className="pf-header-pdf">
            Résumé <ArrowUpRight size={16} />
          </Link>
          <button
            type="button"
            className="pf-menu-button"
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
