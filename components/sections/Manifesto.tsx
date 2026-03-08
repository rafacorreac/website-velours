"use client";

import { motion } from "framer-motion";

export function Manifesto() {
  return (
    <section id="manifesto" className="bg-card border-y border-border py-28 md:py-36 px-6">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Decorative lines + quote */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-16 h-px bg-primary mb-12"
        />

        <motion.blockquote
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light italic text-foreground leading-tight"
        >
          &ldquo;A cozinha é nossa forma de arte.&rdquo;
        </motion.blockquote>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 text-sm tracking-[0.4em] uppercase text-muted-foreground font-medium"
        >
          — Chef Laurent Moreau
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-16 h-px bg-primary mt-12 mb-16"
        />

        {/* Stats pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          {[
            { value: "12", label: "Anos de Excelência" },
            { value: "★", label: "Guia Michelin" },
            { value: "100%", label: "Ingredientes Sazonais" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-3 px-6 py-3 border border-border hover:border-primary transition-colors group"
            >
              <span className="text-xl font-black text-primary group-hover:scale-110 transition-transform">
                {stat.value}
              </span>
              <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
