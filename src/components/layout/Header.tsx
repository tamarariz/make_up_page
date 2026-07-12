"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import type { SiteSettings } from "@/types/content";

const navItems = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/bridal", label: "Bridal" },
  { href: "/about", label: "About" },
  { href: "/reviews", label: "Reviews" },
  { href: "/makeup-lessons", label: "Makeup Lessons" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" }
];

export function Header({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", isMenuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [isMenuOpen]);

  const solid = isScrolled || pathname !== "/";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "border-b border-charcoal/10 bg-warm-white/95 backdrop-blur" : "bg-transparent text-warm-white"
      }`}
    >
      <div className="container-page flex h-[var(--header-height)] items-center justify-between gap-6">
        <Link href="/" className="focus-ring font-serif text-2xl font-semibold tracking-normal" aria-label={`${settings.brandName} home`}>
          {settings.artistName}
        </Link>

        <nav className="hidden items-center gap-5 xl:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`focus-ring relative py-2 text-[0.72rem] font-extrabold uppercase tracking-[0.14em] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100 ${
                  active ? "after:scale-x-100" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" className={`button-base hidden px-4 lg:inline-flex ${solid ? "button-dark" : "border border-warm-white/65 text-warm-white hover:bg-warm-white hover:text-charcoal"}`}>
            Book an Appointment
          </Link>
          <button
            type="button"
            className="focus-ring inline-flex min-h-11 min-w-11 items-center justify-center xl:hidden"
            onClick={() => setIsMenuOpen((value) => !value)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`fixed inset-0 top-[var(--header-height)] z-40 bg-warm-white text-charcoal transition-transform duration-300 xl:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="container-page flex min-h-[calc(100svh-var(--header-height))] flex-col justify-between py-8" aria-label="Mobile navigation">
          <div className="grid gap-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setIsMenuOpen(false)} className="focus-ring font-serif text-[clamp(2.2rem,11vw,4.8rem)] leading-none">
                {item.label}
              </Link>
            ))}
          </div>
          <div className="grid gap-5 border-t border-charcoal/15 pt-6">
            <p className="subheading max-w-md">{settings.hero.subline}</p>
            <Link href="/contact" onClick={() => setIsMenuOpen(false)} className="button-base button-dark focus-ring w-full">
              Book an Appointment
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
