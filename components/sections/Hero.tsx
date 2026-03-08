"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1920&q=80",
];

const LETTERS = "VELOURS".split("");

export function Hero() {
  const [imageIndex, setImageIndex] = useState(0);

  // Advance background image every 6 seconds
  useEffect(() => {
    const id = setInterval(
      () => setImageIndex((i) => (i + 1) % HERO_IMAGES.length),
      6000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* ── Background slideshow ── */}
      <AnimatePresence mode="sync">
        <motion.div
          key={imageIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={HERO_IMAGES[imageIndex]}
            alt="VELOURS — Alta Gastronomia"
            fill
            className="object-cover"
            priority={imageIndex === 0}
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>

      {/* Dark gradient overlay — always on top of images */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-black/90 z-10" />

      {/* Grain texture */}
      <div
        className="absolute inset-0 z-10 opacity-[0.035] animate-grain pointer-events-none overflow-hidden"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "200px 200px",
        }}
      />

      {/* ── Content ── */}
      <div className="relative z-20 flex flex-col items-center text-center px-6 w-full max-w-3xl mx-auto">

        {/* Decorative label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="h-px w-8 sm:w-12 bg-primary shrink-0" />
          <span className="text-xs sm:text-sm tracking-[0.3em] uppercase text-primary font-semibold whitespace-nowrap">
            Alta Gastronomia · São Paulo
          </span>
          <div className="h-px w-8 sm:w-12 bg-primary shrink-0" />
        </motion.div>

        {/* ── VELOURS — letter-by-letter entrance, then glow cascade ── */}
        <h1 className="flex tracking-[0.15em] uppercase leading-none">
          {LETTERS.map((letter, i) => (
            <motion.span
              key={i}
              className="font-black text-7xl sm:text-8xl md:text-9xl text-white inline-block"
              // Entrance: staggered slide up
              initial={{ opacity: 0, y: 40 }}
              animate={{
                opacity: 1,
                y: 0,
                // After entrance: glow wave repeats every 5s
                textShadow: [
                  "0 0 0px rgba(245,158,11,0)",
                  "0 0 40px rgba(245,158,11,0.9)",
                  "0 0 0px rgba(245,158,11,0)",
                ],
              }}
              transition={{
                // Entrance phase
                opacity: { duration: 0.5, delay: 0.4 + i * 0.08 },
                y: { duration: 0.7, delay: 0.4 + i * 0.08 },
                // Glow phase — starts after entrance, each letter offset
                textShadow: {
                  duration: 0.6,
                  delay: 1.8 + i * 0.12,
                  repeat: Infinity,
                  repeatDelay: 4.5,
                  ease: "easeInOut",
                },
              }}
            >
              {letter}
            </motion.span>
          ))}
        </h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-6 text-base sm:text-lg tracking-[0.25em] uppercase text-white/85 font-light"
        >
          Onde cada prato conta uma história
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2 }}
          className="mt-12 flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="https://wa.me/5511988887777?text=Olá! Gostaria de fazer uma reserva no VELOURS."
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-primary text-primary-foreground text-sm font-bold tracking-[0.25em] uppercase hover:bg-primary-dark transition-colors"
          >
            Fazer Reserva
          </a>
          <button
            onClick={() =>
              document.getElementById("cardapio")?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-8 py-4 border border-white/40 text-white text-sm font-medium tracking-[0.25em] uppercase hover:border-primary hover:text-primary transition-colors"
          >
            Ver Cardápio
          </button>
        </motion.div>
      </div>

      {/* Slide indicator dots */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {HERO_IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => setImageIndex(i)}
            aria-label={`Imagem ${i + 1}`}
            className="transition-all duration-300"
          >
            <motion.span
              className="block rounded-full bg-white"
              animate={{
                width: i === imageIndex ? 20 : 6,
                height: 6,
                opacity: i === imageIndex ? 1 : 0.35,
              }}
              transition={{ duration: 0.4 }}
            />
          </button>
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() =>
          document.getElementById("manifesto")?.scrollIntoView({ behavior: "smooth" })
        }
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white/50 hover:text-white/90 transition-colors"
        aria-label="Rolar para baixo"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ChevronDown size={26} />
        </motion.div>
      </motion.button>
    </section>
  );
}
