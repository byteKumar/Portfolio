"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { person } from "../../data/profile";
import { Close, Download, Menu, Moon, Sun } from "./icons";

const links = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "apps", label: "Apps" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "stories", label: "Deep dives", href: "/stories" },
  { id: "contact", label: "Contact" },
];

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch (e) {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="grid h-11 w-11 place-items-center rounded-full text-ink/75 transition-colors hover:bg-ink/[0.06] hover:text-ink"
    >
      {dark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
    </button>
  );
}

export default function SiteNav({ onHome = true }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefix = onHome ? "" : "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        // No backdrop blur while the menu is open: a backdrop filter would trap
        // the fixed full-screen menu inside the 72px header.
        open
          ? "bg-bg shadow-[0_1px_0_rgb(var(--line)/0.1)]"
          : scrolled
          ? "bg-bg/95 shadow-[0_1px_0_rgb(var(--line)/0.1)] backdrop-blur-md"
          : "bg-bg/0"
      }`}
    >
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="Chaman Kumar, home">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink font-mono text-[13px] font-medium text-bg transition-colors group-hover:bg-accent group-hover:text-accent-ink">
            CK
          </span>
          <span className="text-[17px] font-semibold tracking-[-0.01em]">{person.name}</span>
        </Link>

        <nav aria-label="Sections" className="hidden items-center gap-0.5 xl:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={l.href || `${prefix}#${l.id}`}
              className="rounded-full px-3 py-2 text-[15px] font-medium text-ink/70 transition-colors hover:bg-ink/[0.05] hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <a href={person.resume} target="_blank" rel="noopener" className="btn-primary hidden sm:inline-flex">
            <Download />
            Download résumé
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-ink/[0.06] xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-bg xl:hidden">
          <nav aria-label="Sections" className="wrap flex flex-col pb-10 pt-4">
            {links.map((l) => (
              <a
                key={l.id}
                href={l.href || `${prefix}#${l.id}`}
                onClick={() => setOpen(false)}
                className="border-b border-line/10 py-4 font-display text-[28px] font-medium tracking-[-0.02em]"
              >
                {l.label}
              </a>
            ))}
            <a href={person.resume} target="_blank" rel="noopener" className="btn-primary mt-8 w-full">
              <Download />
              Download résumé
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
