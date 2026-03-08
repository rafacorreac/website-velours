"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EXPERIENCES } from "@/lib/experiences";

export function Experience() {
  return (
    <section id="experiencia" className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-primary font-medium mb-3">
            Além do prato
          </p>
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground">
            A EXPERIÊNCIA
          </h2>
        </motion.div>

        {/* Cards grid — 2x2 on desktop, 1 col on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={exp.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                href={`/experiencias/${exp.slug}`}
                className="group relative flex min-h-[420px] bg-background overflow-hidden block"
              >
                {/* Background image */}
                <Image
                  src={exp.image}
                  alt={exp.title}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-75"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />

                {/* Default overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                {/* Content at bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  {/* Tag */}
                  <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs tracking-[0.2em] uppercase font-medium mb-3">
                    {exp.tag}
                  </span>
                  <h3 className="text-2xl font-black uppercase text-white mb-2">
                    {exp.title}
                  </h3>
                  <p className="text-white/75 text-sm mb-3 font-light italic leading-snug">
                    {exp.tagline}
                  </p>
                  <p className="text-white/70 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-75 line-clamp-2">
                    {exp.shortDescription}
                  </p>

                  {/* Price + CTA */}
                  <div className="mt-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    <span className="text-primary font-black text-sm">
                      a partir de {exp.price}
                    </span>
                    <span className="flex items-center gap-2 text-white text-xs tracking-[0.2em] uppercase">
                      Saiba mais <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
