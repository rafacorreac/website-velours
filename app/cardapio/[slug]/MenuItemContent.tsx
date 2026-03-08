"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Wine, ChevronRight } from "lucide-react";
import { getMenuItemBySlug, MENU_ITEMS, CATEGORY_LABELS } from "@/lib/menu";

export function MenuItemContent({ slug }: { slug: string }) {
  const item = getMenuItemBySlug(slug);
  if (!item) return null;

  const Icon = item.icon;
  const related = MENU_ITEMS.filter(
    (m) => m.category === item.category && m.slug !== slug
  ).slice(0, 4);

  const whatsappUrl = `https://wa.me/5511988887777?text=${encodeURIComponent(
    `Olá! Gostaria de reservar uma mesa no VELOURS e estou interessado no prato "${item.name}".`
  )}`;

  return (
    <main className="min-h-screen bg-background pt-16">
      {/* Hero */}
      <div className="relative h-[50vh] md:h-[65vh] min-h-[400px] overflow-hidden">
        <Image
          src={item.heroImage}
          alt={item.name}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

        {/* Price badge */}
        <div className="absolute top-6 right-6 bg-primary text-primary-foreground px-4 py-2 text-sm font-black tracking-widest">
          {item.price}
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-white/50 text-xs tracking-[0.2em] uppercase mb-3">
              <Link href="/#cardapio" className="hover:text-white transition-colors">
                Cardápio
              </Link>
              <ChevronRight size={12} />
              <span className="text-primary">{CATEGORY_LABELS[item.category]}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-white">
              {item.name}
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12 lg:gap-16">
        {/* Left: Main content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col gap-10"
        >
          {/* Description */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="p-2 bg-primary-light">
                <Icon size={18} className="text-primary" />
              </span>
              <h2 className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-medium">
                Sobre o prato
              </h2>
            </div>
            <p className="text-foreground leading-relaxed text-lg">
              {item.longDescription}
            </p>
          </div>

          {/* Ingredients */}
          <div>
            <h2 className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-medium mb-4">
              Ingredientes principais
            </h2>
            <div className="flex flex-wrap gap-2">
              {item.ingredients.map((ing) => (
                <span
                  key={ing}
                  className="px-4 py-2 border border-border text-xs tracking-[0.1em] uppercase text-foreground hover:border-primary hover:text-primary transition-colors"
                >
                  {ing}
                </span>
              ))}
            </div>
          </div>

          {/* Story */}
          <div className="border-l-2 border-primary pl-6">
            <h2 className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-medium mb-3">
              História do prato
            </h2>
            <p className="italic text-muted-foreground leading-relaxed">
              {item.story}
            </p>
          </div>
        </motion.div>

        {/* Right: Sticky sidebar */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col gap-6"
        >
          <div className="sticky top-24">
            {/* Price */}
            <div className="bg-card border border-border p-6 mb-4">
              <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">Preço</p>
              <p className="text-4xl font-black text-primary">{item.price}</p>
              <p className="text-xs text-muted-foreground mt-1">por pessoa · sem bebidas</p>
            </div>

            {/* Pairings */}
            <div className="bg-card border border-border p-6 mb-4">
              <div className="flex items-center gap-2 mb-4">
                <Wine size={16} className="text-primary" />
                <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-medium">
                  Harmonizações
                </p>
              </div>
              <ul className="flex flex-col gap-2">
                {item.pairings.map((pairing) => (
                  <li key={pairing} className="flex items-start gap-2 text-sm text-foreground">
                    <span className="text-primary mt-0.5">·</span>
                    {pairing}
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-4 bg-primary text-primary-foreground text-xs font-bold tracking-[0.3em] uppercase text-center hover:bg-primary-dark transition-colors mb-3"
            >
              Reservar e Pedir
            </a>

            <Link
              href="/#cardapio"
              className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft size={12} />
              Ver Cardápio Completo
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Related items */}
      {related.length > 0 && (
        <div className="bg-card border-t border-border py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-xs tracking-[0.4em] uppercase text-muted-foreground font-medium mb-8">
              Outros {CATEGORY_LABELS[item.category]}
            </h2>
            <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/cardapio/${rel.slug}`}
                  className="group shrink-0 w-56"
                >
                  <div className="relative h-36 overflow-hidden bg-muted mb-3">
                    <Image
                      src={rel.image}
                      alt={rel.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="224px"
                    />
                  </div>
                  <p className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                    {rel.name}
                  </p>
                  <p className="text-xs text-primary font-black mt-1">{rel.price}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile sticky CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm border-t border-border p-4">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full py-4 bg-primary text-primary-foreground text-xs font-bold tracking-[0.3em] uppercase text-center"
        >
          Reservar — {item.price}
        </a>
      </div>
    </main>
  );
}
