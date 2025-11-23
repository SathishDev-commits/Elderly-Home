// src/components/Header.jsx
import { useState } from "react";
import logo from "../assets/bg-loo.png";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#programs", label: "Programs" },
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#get-involved", label: "Get Involved" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((v) => !v);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-header backdrop-blur-md border-b border-header shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
      {/* Top bar */}
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: logo + text */}
        <a href="#home" className="flex items-center gap-3" onClick={closeMenu}>
          <img
            src={logo}
            alt="Manamakil Foundation logo"
            className="h-14 w-14 object-contain drop-shadow-sm"
            loading="lazy"
          />
          <div className="hidden sm:flex sm:flex-col">
            <span className="text-sm font-semibold tracking-tight text-slate-900">
              Manamakil Psychiatric
            </span>
            <span className="text-xs font-medium text-slate-600">
              Rehabilitation &amp; Research Foundation
            </span>
          </div>
        </a>

        {/* Center nav (desktop only) */}
        <nav className="hidden flex-1 items-center justify-center md:flex">
          <ul className="flex items-center gap-8 text-sm font-semibold text-slate-100">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="
                    relative px-1 py-1.5
                    transition-colors duration-200
                    hover:text-[var(--color-primary)]
                    text-slate-900
                    after:absolute after:left-0 after:-bottom-1
                    after:h-[2px] after:w-0
                    after:bg-[var(--color-primary)]
                    after:transition-all after:duration-300
                    hover:after:w-full
                  "
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right: menu + donate */}
        <div className="flex items-center gap-3">
          {/* Mobile menu toggle */}
          <button
            onClick={toggleMenu}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-primary hover:text-primary md:hidden"
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
          >
            <span>{isOpen ? "Close" : "Menu"}</span>
            <span className="flex flex-col gap-[3px]">
              <span className="h-[2px] w-3 bg-current rounded" />
              <span className="h-[2px] w-3 bg-current rounded" />
            </span>
          </button>

          {/* Donate CTA (always visible) */}
          <a
            href="#donate"
            className="inline-flex items-center gap-2 rounded-none bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[rgba(36,57,191,0.4)] transition-all duration-200 hover:from-[var(--color-primary-dark)] hover:to-[var(--color-primary-darker)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/70 focus-visible:ring-offset-2"
          >
            Call Us
          </a>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {isOpen && (
        <nav className="md:hidden border-t border-header bg-header-mobile">
          <ul className="flex flex-col gap-1 px-4 py-3 text-sm font-medium text-slate-800">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="relative block rounded-lg px-3 py-2 hover:bg-white hover:text-primary
                             after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:w-0 after:bg-[var(--color-primary)] after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-1">
              <a
                href="#donate"
                onClick={closeMenu}
                className="flex items-center justify-center rounded-none bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] px-4 py-2 text-sm font-semibold text-white shadow-md"
              >
                Call Us
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
