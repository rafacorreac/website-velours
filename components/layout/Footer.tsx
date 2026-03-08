"use client";

import { Instagram, MapPin, Phone, UtensilsCrossed } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-16 px-6">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-8">
        {/* Logo */}
        <div className="flex flex-col items-center gap-3">
          <span className="p-3 bg-primary rounded-sm">
            <UtensilsCrossed size={22} className="text-primary-foreground" />
          </span>
          <p className="text-5xl font-black tracking-[0.4em] uppercase text-foreground">
            VELOURS
          </p>
          <p className="text-sm text-muted-foreground tracking-[0.3em] uppercase">
            Alta Gastronomia
          </p>
        </div>

        <hr className="w-24 border-border" />

        {/* Nav links */}
        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {["Cardápio", "História", "Experiência", "Reconhecimentos", "Reservas"].map((item, i, arr) => (
            <span key={item} className="flex items-center gap-6">
              <a
                href={`/#${item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`}
                className="text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors"
              >
                {item}
              </a>
              {i < arr.length - 1 && (
                <span className="text-border text-xs">·</span>
              )}
            </span>
          ))}
        </nav>

        {/* Contact info */}
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <MapPin size={14} className="text-primary" />
            Rua Augusta, 1500 — Jardins, São Paulo
          </span>
          <span className="hidden sm:block text-border">·</span>
          <span className="flex items-center gap-2">
            <Phone size={14} className="text-primary" />
            (11) 9 8888-7777
          </span>
        </div>

        <hr className="w-24 border-border" />

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground">
          <span>© 2025 VELOURS. Todos os direitos reservados.</span>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-foreground transition-colors"
          >
            <Instagram size={14} />
            @velours.sp
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Política de Privacidade
          </a>
        </div>
      </div>
    </footer>
  );
}
