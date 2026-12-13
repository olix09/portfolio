"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Menu, X, Command, ArrowUpRight, Copy, Check } from "lucide-react";
import { navItems, siteConfig } from "@/data/portfolio";
import { toast } from "sonner";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const paletteInputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  // Track scrolled state passively and active section via IntersectionObserver (zero layout thrashing)
  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 36;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = navItems
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    for (const sec of sections) {
      observer.observe(sec);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  // Global keyboard shortcuts: Cmd/Ctrl+K for quick jump, Escape to close menus
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMobileOpen(false);
        setPaletteOpen((prev) => !prev);
        return;
      }
      if (e.key === "Escape") {
        setMobileOpen(false);
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (paletteOpen) {
      setQuery("");
      requestAnimationFrame(() => paletteInputRef.current?.focus());
    }
  }, [paletteOpen]);

  const navigateTo = useCallback((href: string) => {
    setMobileOpen(false);
    setPaletteOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      toast.success("Email address copied to clipboard.");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Unable to copy email.");
    }
  }, []);

  const filteredNav = navItems.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
          scrolled
            ? "bg-[#050505]/90 backdrop-blur-md border-b border-white/[0.08]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="flex items-center justify-between max-w-7xl mx-auto px-6 lg:px-16 h-16">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigateTo("#home");
            }}
            className="inline-flex items-center gap-2 text-base font-bold text-white tracking-tight hover:opacity-80 transition-opacity"
          >
            <span>
              {siteConfig.initials}
              <span className="text-white/40">.</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.href);
                  }}
                  className={`relative text-xs px-3 py-1.5 rounded-md transition-colors duration-150 ${
                    isActive
                      ? "text-white bg-white/[0.08]"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <span
              aria-hidden="true"
              className="mx-2 h-4 w-px bg-white/[0.1]"
            />

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open quick navigation menu"
              className="inline-flex items-center gap-1.5 text-[11px] font-mono text-neutral-400 hover:text-white px-2.5 py-1.5 rounded-md border border-white/[0.08] hover:border-white/25 transition-colors"
            >
              <Command size={12} />
              <span>K</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("#contact");
              }}
              className="ml-2 text-xs font-medium px-4 py-1.5 rounded-md bg-white text-black hover:bg-neutral-200 transition-colors"
            >
              Let&apos;s Talk
            </a>
          </nav>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open quick navigation menu"
              className="p-2 text-neutral-400 hover:text-white border border-white/[0.08] rounded-md"
            >
              <Command size={16} />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="p-2 text-neutral-300 hover:text-white transition-colors"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-label="Mobile Navigation"
          className="fixed inset-x-4 top-20 z-40 bg-[#0a0a0a] border border-white/[0.12] rounded-xl p-3 md:hidden panel-enter"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item, idx) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.href);
                  }}
                  className={`flex items-center justify-between text-sm px-3.5 py-2.5 rounded-lg transition-colors ${
                    isActive
                      ? "bg-white/[0.08] text-white"
                      : "text-neutral-400 hover:text-white hover:bg-white/[0.04]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] text-neutral-500 tabular-nums">
                    0{idx + 1}
                  </span>
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("#contact");
              }}
              className="mt-2 text-sm font-medium text-center px-4 py-2.5 rounded-lg bg-white text-black hover:bg-neutral-200 transition-colors"
            >
              Let&apos;s Talk
            </a>
          </div>
        </div>
      )}

      {/* Instant 0ms Quick-Jump Command Palette (Emil Kowalski Gate 1) */}
      {paletteOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation"
          className="fixed inset-0 z-[70] flex items-start justify-center pt-[16vh] px-4 bg-black/75"
          onClick={() => setPaletteOpen(false)}
        >
          <div
            className="w-full max-w-md bg-[#0c0c0c] border border-white/[0.14] rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.08]">
              <Command size={14} className="text-neutral-400 shrink-0" />
              <input
                ref={paletteInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && filteredNav[0]) {
                    navigateTo(filteredNav[0].href);
                  }
                }}
                placeholder="Jump to section..."
                aria-label="Filter sections"
                className="w-full bg-transparent text-sm text-white placeholder:text-neutral-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setPaletteOpen(false)}
                className="font-mono text-[10px] text-neutral-400 border border-white/[0.1] px-1.5 py-0.5 rounded"
              >
                ESC
              </button>
            </div>

            <div className="p-2">
              <p className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                Sections
              </p>
              {filteredNav.length === 0 ? (
                <p className="px-3 py-4 text-xs text-neutral-500">
                  No matching sections.
                </p>
              ) : (
                filteredNav.map((item, idx) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => navigateTo(item.href)}
                    className="w-full flex items-center justify-between px-3 py-2 text-sm text-neutral-300 hover:text-white hover:bg-white/[0.06] rounded-lg text-left"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-neutral-500 tabular-nums">
                      0{idx + 1}
                    </span>
                  </button>
                ))
              )}

              <div className="my-2 h-px bg-white/[0.06]" />
              <p className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                Actions
              </p>

              <button
                type="button"
                onClick={copyEmail}
                className="w-full flex items-center justify-between px-3 py-2 text-sm text-neutral-300 hover:text-white hover:bg-white/[0.06] rounded-lg text-left"
              >
                <span className="inline-flex items-center gap-2">
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  Copy email ({siteConfig.email})
                </span>
                <span className="font-mono text-[10px] text-neutral-500">
                  {copied ? "COPIED" : "COPY"}
                </span>
              </button>

              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setPaletteOpen(false)}
                className="w-full flex items-center justify-between px-3 py-2 text-sm text-neutral-300 hover:text-white hover:bg-white/[0.06] rounded-lg"
              >
                <span>Open GitHub Profile</span>
                <ArrowUpRight size={14} className="text-neutral-500" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
