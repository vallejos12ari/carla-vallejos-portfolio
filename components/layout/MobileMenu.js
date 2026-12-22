"use client";

import { useState } from "react";

export default function MobileMenu({ links, languageSwitcher, themeToggle, labels }) {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <div className="relative md:hidden">
      <button
        type="button"
        className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        aria-controls="mobile-navigation"
        aria-expanded={isOpen}
        aria-label={isOpen ? labels.menuClose : labels.menuOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span aria-hidden="true" className="text-xl leading-none">
          {isOpen ? "×" : "☰"}
        </span>
      </button>

      <nav
        id="mobile-navigation"
        className={`${isOpen ? "flex" : "hidden"} absolute right-0 top-14 min-w-48 flex-col gap-1 rounded-lg border border-border bg-surface p-2 shadow-lg`}
        aria-label={labels.mobile}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="rounded-md px-3 py-2 text-base text-foreground hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
            onClick={closeMenu}
          >
            {link.label}
          </a>
        ))}
        <div className="border-t border-border px-3 py-2" onClick={closeMenu}>
          <div className="flex items-center justify-between gap-4">
            {languageSwitcher}
            {themeToggle}
          </div>
        </div>
      </nav>
    </div>
  );
}
