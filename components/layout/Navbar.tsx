"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, UtensilsCrossed } from "lucide-react";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";

const NAV_LINKS = [
  { label: "Cardápio", href: "/#cardapio", sectionId: "cardapio" },
  { label: "História", href: "/#historia", sectionId: "historia" },
  { label: "Experiências", href: "/#experiencia", sectionId: "experiencia" },
  { label: "Reconhecimentos", href: "/#reconhecimentos", sectionId: "reconhecimentos" },
  { label: "Reservas", href: "/#contato", sectionId: "contato" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [showTheme, setShowTheme] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  // Only show ThemeSwitcher when ?theme=true is in the URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setShowTheme(params.get("theme") === "true");
  }, [pathname]);

  // Scroll detection for background blur
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section tracking via IntersectionObserver
  useEffect(() => {
    if (!isHome) return;

    const sectionIds = NAV_LINKS.map((l) => l.sectionId);
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.25, rootMargin: "-80px 0px -40% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, [isHome]);

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    setMobileOpen(false);
    if (isHome && href.startsWith("/#")) {
      e.preventDefault();
      const id = href.slice(2);
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      {/* Top row: LOGO (left) | nav links (center, desktop) | actions (right) */}
      <div className="flex items-center justify-between px-6 md:px-10 h-16 gap-4">
        {/* Left: Logo */}
        <a
          href={isHome ? "#" : "/"}
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
              setActiveSection("");
            }
          }}
          className="flex items-center gap-2.5 hover:text-primary transition-colors shrink-0 group"
        >
          <span className="p-1.5 bg-primary rounded-sm group-hover:bg-primary-dark transition-colors">
            <UtensilsCrossed size={14} className="text-primary-foreground" />
          </span>
          <span className="text-lg font-black tracking-[0.4em] uppercase text-foreground group-hover:text-primary transition-colors">
            VELOURS
          </span>
        </a>

        {/* Center: Nav links (desktop) */}
        <nav className="hidden md:flex items-center gap-1 flex-1 justify-center">
          {NAV_LINKS.map((link) => {
            const isActive = isHome && activeSection === link.sectionId;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative px-3 py-2 text-sm tracking-[0.1em] uppercase font-medium transition-colors rounded-sm ${
                  isActive
                    ? "text-primary"
                    : scrolled
                    ? "text-foreground/80 hover:text-foreground"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
                {/* Active indicator dot */}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-dot"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: ThemeSwitcher (hidden unless ?theme=true) + Reservar + Mobile toggle */}
        <div className="flex items-center gap-2 shrink-0">
          {showTheme && <ThemeSwitcher />}
          <a
            href="https://wa.me/5511988887777?text=Olá! Gostaria de fazer uma reserva no VELOURS."
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden md:inline-flex items-center px-4 py-2 text-xs font-bold tracking-widest uppercase transition-colors ${
              scrolled
                ? "bg-primary text-primary-foreground hover:bg-primary-dark"
                : "bg-white/10 text-white border border-white/30 hover:bg-primary hover:border-primary hover:text-primary-foreground"
            }`}
          >
            Reservar
          </a>
          <button
            className={`md:hidden transition-colors ${
              scrolled ? "text-foreground hover:text-primary" : "text-white hover:text-primary"
            }`}
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-background/98 backdrop-blur-md border-b border-border px-6 pb-6 flex flex-col gap-1 overflow-hidden"
          >
            {NAV_LINKS.map((link) => {
              const isActive = isHome && activeSection === link.sectionId;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`flex items-center gap-2 text-sm tracking-[0.15em] uppercase py-3 border-b border-border/50 transition-colors ${
                    isActive
                      ? "text-primary font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />}
                  {link.label}
                </a>
              );
            })}
            <a
              href="https://wa.me/5511988887777?text=Olá! Gostaria de fazer uma reserva no VELOURS."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center justify-center px-4 py-3 bg-primary text-primary-foreground text-xs font-bold tracking-widest uppercase"
            >
              Fazer Reserva
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
