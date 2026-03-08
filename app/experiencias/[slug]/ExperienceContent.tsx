"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Clock,
  Users,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  Quote,
} from "lucide-react";
import { getExperienceBySlug, EXPERIENCES } from "@/lib/experiences";

export function ExperienceContent({ slug }: { slug: string }) {
  const exp = getExperienceBySlug(slug);
  if (!exp) return null;

  const [selectedPackage, setSelectedPackage] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const whatsappUrl = `https://wa.me/5511988887777?text=${encodeURIComponent(
    `Olá! Gostaria de saber mais sobre a experiência "${exp.title}" no VELOURS.`
  )}`;

  const related = EXPERIENCES.filter((e) => e.slug !== slug).slice(0, 3);

  return (
    <main className="min-h-screen bg-background pt-16">
      {/* ── HERO ── */}
      <div className="relative h-[60vh] md:h-[75vh] min-h-[480px] overflow-hidden">
        <Image
          src={exp.heroImage}
          alt={exp.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />

        {/* Tag badge */}
        <div className="absolute top-6 left-6 md:left-14 px-4 py-2 bg-primary text-primary-foreground text-xs font-bold tracking-[0.3em] uppercase">
          {exp.tag}
        </div>

        {/* Title block */}
        <div className="absolute bottom-0 left-0 right-0 px-6 md:px-14 pb-10 md:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-white/40 text-xs tracking-[0.2em] uppercase mb-4">
              <Link href="/#experiencia" className="hover:text-white/70 transition-colors">
                Experiências
              </Link>
              <ChevronRight size={12} />
              <span className="text-primary">{exp.tag}</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight text-white leading-none mb-3">
              {exp.title}
            </h1>
            <p className="text-lg md:text-xl italic text-white/50 font-light">
              {exp.tagline}
            </p>

            {/* Quick stats */}
            <div className="flex flex-wrap gap-6 mt-6">
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <Clock size={14} className="text-primary" />
                {exp.duration}
              </div>
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <Users size={14} className="text-primary" />
                {exp.capacity}
              </div>
              <div className="text-primary font-black text-sm">
                a partir de {exp.price}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── BODY ── */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-16">

        {/* ── LEFT COLUMN ── */}
        <div className="flex flex-col gap-16">

          {/* Description */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <h2 className="text-xs tracking-[0.4em] uppercase text-primary font-medium mb-5">
              Sobre a Experiência
            </h2>
            <p className="text-foreground leading-relaxed text-lg">
              {exp.longDescription}
            </p>
          </motion.section>

          {/* What's included */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-xs tracking-[0.4em] uppercase text-primary font-medium mb-5">
              O que está incluído
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {exp.includes.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-primary mt-0.5 shrink-0" />
                  <span className="text-sm text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </motion.section>

          {/* Gallery */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <h2 className="text-xs tracking-[0.4em] uppercase text-primary font-medium mb-5">
              Galeria
            </h2>
            <div className="grid grid-cols-3 gap-2">
              {exp.gallery.map((src, i) => (
                <div key={i} className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={src}
                    alt={`${exp.title} — imagem ${i + 1}`}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 1024px) 33vw, 250px"
                  />
                </div>
              ))}
            </div>
          </motion.section>

          {/* Ideal for */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 className="text-xs tracking-[0.4em] uppercase text-primary font-medium mb-5">
              Ideal para
            </h2>
            <div className="flex flex-wrap gap-2">
              {exp.idealFor.map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 border border-border text-xs text-foreground hover:border-primary hover:text-primary transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.section>

          {/* Testimonial */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="bg-card border border-border p-8"
          >
            <Quote size={32} className="text-primary/30 mb-4" />
            <blockquote className="text-lg italic text-foreground leading-relaxed mb-5">
              &ldquo;{exp.testimonial.text}&rdquo;
            </blockquote>
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-primary" />
              <div>
                <p className="text-sm font-bold text-foreground">{exp.testimonial.author}</p>
                <p className="text-xs text-muted-foreground">{exp.testimonial.role}</p>
              </div>
            </div>
          </motion.section>

          {/* FAQ */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className="text-xs tracking-[0.4em] uppercase text-primary font-medium mb-6">
              Perguntas Frequentes
            </h2>
            <div className="flex flex-col gap-px bg-border">
              {exp.faq.map((item, i) => (
                <div key={i} className="bg-background">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-muted/30 transition-colors"
                    aria-expanded={openFaq === i}
                  >
                    <span className="text-sm font-medium text-foreground">{item.question}</span>
                    <motion.span
                      animate={{ rotate: openFaq === i ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="shrink-0 text-muted-foreground"
                    >
                      <ChevronDown size={16} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.section>
        </div>

        {/* ── RIGHT SIDEBAR ── */}
        <motion.aside
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col gap-4"
        >
          <div className="sticky top-24 flex flex-col gap-4">

            {/* Package selector */}
            <div className="bg-card border border-border p-6">
              <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4 font-medium">
                Escolha seu pacote
              </p>
              <div className="flex flex-col gap-2 mb-5">
                {exp.packages.map((pkg, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedPackage(i)}
                    className={`w-full text-left px-4 py-3 border transition-all text-sm ${
                      selectedPackage === i
                        ? "border-primary bg-primary-light text-foreground"
                        : "border-border hover:border-primary/50 text-muted-foreground"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-medium leading-tight">{pkg.name}</span>
                      <span className="font-black text-primary shrink-0 text-xs">{pkg.price}</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Selected package details */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedPackage}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="border-t border-border pt-4"
                >
                  <p className="text-xs text-muted-foreground mb-3">
                    {exp.packages[selectedPackage].description}
                  </p>
                  <ul className="flex flex-col gap-1.5">
                    {exp.packages[selectedPackage].includes.map((inc) => (
                      <li key={inc} className="flex items-center gap-2 text-xs text-foreground">
                        <CheckCircle2 size={12} className="text-primary shrink-0" />
                        {inc}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* CTA */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-4 bg-primary text-primary-foreground text-xs font-bold tracking-[0.3em] uppercase text-center hover:bg-primary-dark transition-colors"
            >
              Reservar esta Experiência
            </a>

            <Link
              href="/#experiencia"
              className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft size={12} />
              Ver todas as experiências
            </Link>
          </div>
        </motion.aside>
      </div>

      {/* ── OTHER EXPERIENCES ── */}
      {related.length > 0 && (
        <section className="bg-card border-t border-border py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-xs tracking-[0.4em] uppercase text-muted-foreground font-medium mb-8">
              Outras Experiências
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/experiencias/${rel.slug}`}
                  className="group relative min-h-[260px] bg-background overflow-hidden block"
                >
                  <Image
                    src={rel.image}
                    alt={rel.title}
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-75"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="text-xs tracking-widest uppercase text-primary font-medium">
                      {rel.tag}
                    </span>
                    <h3 className="text-lg font-black uppercase text-white mt-1">
                      {rel.title}
                    </h3>
                    <p className="text-white/50 text-xs italic mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {rel.tagline}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobile sticky CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm border-t border-border p-4">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full py-4 bg-primary text-primary-foreground text-xs font-bold tracking-[0.3em] uppercase text-center"
        >
          Reservar — a partir de {exp.price}
        </a>
      </div>
    </main>
  );
}
