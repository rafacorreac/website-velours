"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function Story() {
  return (
    <section id="historia" className="bg-background overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] min-h-[640px]">
        {/* Left: Large atmospheric image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative min-h-[400px] lg:min-h-[640px]"
        >
          <Image
            src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1200&q=80"
            alt="Chef Laurent Moreau"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 60vw"
          />
          {/* Right-edge gradient to blend into text section */}
          <div className="hidden lg:block absolute inset-y-0 right-0 w-32 bg-gradient-to-r from-transparent to-card" />
          {/* Bottom gradient for mobile */}
          <div className="lg:hidden absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-card to-transparent" />
        </motion.div>

        {/* Right: Text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="bg-card flex flex-col justify-center px-8 md:px-12 py-16"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-primary font-medium mb-4">
            A Nossa História
          </p>
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-foreground leading-tight mb-6">
            UMA VIDA DEDICADA AO SABOR
          </h2>

          <div className="h-px w-12 bg-primary mb-6" />

          <p className="text-muted-foreground leading-relaxed mb-4">
            Laurent Moreau nasceu em Lyon, o coração gastronômico da França, e passou sua infância entre o mercado Paul Bocuse e a cozinha da avó. Aos 18 anos, entrou pelo fundo do Bouchon de Lyon e nunca mais saiu da cozinha.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Após passagens pelo Noma em Copenhague, Narisawa em Tóquio e Geranium em Copenhagen, Laurent chegou ao Brasil em 2012 apaixonado pela riqueza dos ingredientes locais. Em 2013, abriu o VELOURS no Jardins, com uma missão simples: contar histórias através da comida.
          </p>

          {/* Chef signature */}
          <p className="font-serif italic text-2xl text-primary/80">
            Laurent Moreau
          </p>
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mt-1">
            Chef & Fundador
          </p>
        </motion.div>
      </div>
    </section>
  );
}
