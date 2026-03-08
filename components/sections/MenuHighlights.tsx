"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MENU_ITEMS, CATEGORY_LABELS, type MenuCategory } from "@/lib/menu";

const CATEGORIES: MenuCategory[] = ["entradas", "principais", "sobremesas", "cocktails"];

export function MenuHighlights() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("entradas");

  const filtered = MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="cardapio" className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="text-xs tracking-[0.4em] uppercase text-primary font-medium mb-2">
              O que servimos
            </p>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground">
              CARDÁPIO
            </h2>
          </div>

          {/* Category tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 text-xs tracking-[0.2em] uppercase font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "border border-border text-muted-foreground hover:border-primary hover:text-foreground"
                }`}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>
        </div>

        {/* Cards grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filtered.map((item, index) => (
              <motion.div
                key={item.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
              >
                <Link href={`/cardapio/${item.slug}`} className="group block relative overflow-hidden">
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-500 flex items-end justify-center pb-6">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 text-white text-xs tracking-[0.3em] uppercase font-medium">
                        Ver prato <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>

                  {/* Info strip */}
                  <div className="mt-3 flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-foreground group-hover:text-primary transition-colors text-sm">
                        {item.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                        {item.shortDescription}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm font-black text-primary">
                      {item.price}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View full menu link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link
            href="https://wa.me/5511988887777?text=Olá! Gostaria de fazer uma reserva no VELOURS."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm tracking-[0.2em] uppercase text-muted-foreground hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1"
          >
            Reservar uma mesa <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
