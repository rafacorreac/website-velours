"use client";

import { motion } from "framer-motion";

const PRESS_LOGOS = [
  "Veja SP",
  "Guia Michelin",
  "Forbes Brasil",
  "Estadão",
  "The World's 50 Best",
  "GQ Brasil",
];

const QUOTES = [
  {
    text: "Uma experiência gastronômica que transcende o ato de comer. VELOURS é a prova de que São Paulo chegou ao nível das grandes capitais do mundo.",
    source: "Veja SP",
    year: "2024",
  },
  {
    text: "O Chef Moreau consegue o impossível: fazer ingredientes brasileiros dialogarem com técnicas francesas sem perder a identidade de nenhum dos dois.",
    source: "Forbes Brasil",
    year: "2023",
  },
  {
    text: "Dois anos seguidos na lista dos restaurantes mais impactantes do Brasil. Uma constância raramente vista na alta gastronomia.",
    source: "Estadão — Paladar",
    year: "2024",
  },
];

export function Awards() {
  return (
    <section id="reconhecimentos" className="py-24 px-6 bg-background">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-primary font-medium mb-4">
            O mundo nos reconhece
          </p>
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground mb-4">
            RECONHECIMENTOS
          </h2>
          <div className="flex items-center justify-center gap-3 text-primary text-2xl">
            <span>★</span>
            <span>★</span>
            <span>★</span>
          </div>
        </motion.div>

        {/* Press logos */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-20"
        >
          {PRESS_LOGOS.map((logo, index) => (
            <motion.div
              key={logo}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="px-6 py-3 border border-border/50 hover:border-primary hover:text-foreground text-muted-foreground transition-all cursor-default"
            >
              <span className="text-xs tracking-[0.3em] uppercase font-medium">{logo}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Pull quotes */}
        <div className="flex flex-col gap-px bg-border">
          {QUOTES.map((quote, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-background p-8 md:p-10"
            >
              <p className="text-lg md:text-xl italic text-foreground leading-relaxed mb-4">
                &ldquo;{quote.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="h-px w-8 bg-primary" />
                <span className="text-xs tracking-[0.3em] uppercase text-primary font-medium">
                  {quote.source}
                </span>
                <span className="text-xs text-muted-foreground">{quote.year}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
