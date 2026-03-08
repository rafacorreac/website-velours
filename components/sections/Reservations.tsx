"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, MapPin, Phone, Clock, Users } from "lucide-react";
import { MENU_ITEMS } from "@/lib/menu";

export function Reservations() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contato" className="bg-card">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
        {/* Left: Form */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-background p-8 md:p-14 flex flex-col justify-center"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-primary font-medium mb-3">
            Reserve sua mesa
          </p>
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-foreground mb-8">
            FAÇA SUA RESERVA
          </h2>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                    Nome completo
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Seu nome"
                    className="px-4 py-3 bg-card border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                    Telefone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="(11) 9 0000-0000"
                    className="px-4 py-3 bg-card border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                    Data
                  </label>
                  <input
                    type="date"
                    required
                    className="px-4 py-3 bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                    Horário
                  </label>
                  <select
                    required
                    className="px-4 py-3 bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
                  >
                    <option value="">Selecione</option>
                    <option>19:00</option>
                    <option>19:30</option>
                    <option>20:00</option>
                    <option>20:30</option>
                    <option>21:00</option>
                    <option>21:30</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                  Número de pessoas
                </label>
                <select
                  required
                  className="px-4 py-3 bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
                >
                  <option value="">Selecione</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n}>{n} {n === 1 ? "pessoa" : "pessoas"}</option>
                  ))}
                  <option>Grupo (9+)</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                  Pedidos especiais (opcional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Alergias alimentares, aniversários, pedidos especiais..."
                  className="px-4 py-3 bg-card border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full py-4 bg-primary text-primary-foreground text-xs font-bold tracking-[0.3em] uppercase hover:bg-primary-dark transition-colors mt-2"
              >
                Confirmar Reserva
              </motion.button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center text-center gap-4 py-12"
            >
              <CheckCircle2 size={48} className="text-primary" />
              <h3 className="text-xl font-black uppercase tracking-tight text-foreground">
                Reserva Recebida!
              </h3>
              <p className="text-muted-foreground text-sm">
                Entraremos em contato em até 2 horas para confirmar sua reserva. Esperamos por você no VELOURS.
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Right: Info */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="bg-primary p-8 md:p-14 flex flex-col justify-center"
        >
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-primary-foreground leading-tight mb-10">
            RESERVE SUA MESA
          </h2>

          <div className="flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <MapPin size={18} className="text-primary-foreground/60 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-primary-foreground/60 mb-1">Endereço</p>
                <p className="text-primary-foreground text-sm">
                  Rua Augusta, 1500 — Jardins<br />
                  São Paulo, SP — 01304-000
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone size={18} className="text-primary-foreground/60 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-primary-foreground/60 mb-1">Telefone</p>
                <p className="text-primary-foreground text-sm">(11) 9 8888-7777</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock size={18} className="text-primary-foreground/60 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-primary-foreground/60 mb-1">Horários</p>
                <p className="text-primary-foreground text-sm">
                  Terça a Sexta: 19h – 23h<br />
                  Sábados e Domingos: 12h – 16h · 19h – 23h<br />
                  Segundas: fechado
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Users size={18} className="text-primary-foreground/60 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-primary-foreground/60 mb-1">Grupos</p>
                <p className="text-primary-foreground text-sm">
                  Aceitamos grupos de até 20 pessoas.<br />
                  Para eventos privados, entre em contato.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
