"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Shield, Clock, ThumbsUp, Sparkles, Phone } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { SERVICES } from "@/data/services"
import { ServiceCard } from "@/components/ui/ServiceCard"
import { ContactForm } from "@/components/forms/ContactForm"

// Animation variants
const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-28 pb-24 md:pt-36 md:pb-36 overflow-hidden" style={{ background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(30, 153, 238, 0.10) 0%, transparent 70%), #F0F4F8" }}>

        {/* Floating ambient blobs */}
        <motion.div
          className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px] pointer-events-none"
          animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-40 -right-20 w-[420px] h-[420px] rounded-full bg-secondary/5 blur-[100px] pointer-events-none"
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />



        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial="initial"
            animate="animate"
            variants={stagger}
          >
            {/* Badge */}
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-primary text-sm font-semibold mb-8 shadow-sm border border-secondary/20">
              <Sparkles className="w-4 h-4 text-secondary" />
              <span>Il partner multiservizi di fiducia in Italia</span>
            </motion.div>

            {/* Headline with glow */}
            <motion.div variants={fadeIn} className="relative mb-6">
              {/* Soft animated glow behind headline */}
              <motion.div
                className="absolute inset-0 blur-[60px] rounded-full pointer-events-none -z-10"
                style={{ background: "radial-gradient(ellipse, rgba(30, 153, 238, 0.18) 0%, transparent 70%)" }}
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.h1
                className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-[#0B1220]"
              >
                Soluzioni Professionali per{" "}
                <br className="hidden md:block" />
                <span
                  style={{
                    background: "linear-gradient(100deg, #014375 0%, #1A6FA0 45%, #1E99EE 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Privati e Aziende
                </span>
              </motion.h1>

              {/* Added Motto */}
              <motion.div variants={fadeIn} className="mt-8 mb-4 text-center text-primary/80 font-semibold tracking-widest text-sm uppercase">
                Your Partners Limitless Solution
              </motion.div>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              variants={fadeIn}
              className="text-lg md:text-xl text-zinc-600 mb-12 max-w-2xl mx-auto leading-relaxed"
            >
              Tutti i servizi che ti servono. Un solo partner di fiducia.<br />
              Dall’energia al credito, dalla fiscalità al business: soluzioni complete per privati e aziende.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.div
                whileHover={{ y: -2, boxShadow: "0 12px 40px -8px rgba(1, 67, 117, 0.30)" }}
                transition={{ duration: 0.3 }}
                className="w-full sm:w-auto rounded-full"
              >
                <Button asChild size="xl" className="w-full rounded-full gap-2 shadow-lg shadow-primary/20">
                  <Link href="/servizi">
                    <span>Scopri i Servizi</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ y: -2 }}
                transition={{ duration: 0.3 }}
                className="w-full sm:w-auto rounded-full"
              >
                <Button asChild variant="secondaryOutline" size="xl" className="w-full rounded-full transition-shadow hover:shadow-md">
                  <Link href="/contatti">Richiedi un Preventivo</Link>
                </Button>
              </motion.div>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              variants={fadeIn}
              className="mt-14 flex flex-wrap justify-center gap-x-10 gap-y-4"
            >
              <span className="flex items-center gap-2 text-xs font-semibold text-zinc-400 uppercase tracking-widest">
                <Shield className="w-3.5 h-3.5 text-secondary shrink-0" />
                Affidabilità verificata
              </span>
              <span className="flex items-center gap-2 text-xs font-semibold text-zinc-400 uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5 text-secondary shrink-0" />
                Consulenza gratuita
              </span>
              <span className="flex items-center gap-2 text-xs font-semibold text-zinc-400 uppercase tracking-widest">
                <Clock className="w-3.5 h-3.5 text-secondary shrink-0" />
                Oltre 10 anni di esperienza
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>


      {/* Services Preview Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-brand-text mb-4 tracking-tight">I Nostri Servizi</h2>
            <p className="text-zinc-500 text-lg leading-relaxed">Un unico partner per ogni esigenza — dalla casa all&apos;azienda, sempre con la massima professionalità.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.slice(0, 6).map((service, i) => (
              <ServiceCard
                key={service.slug}
                slug={service.slug}
                title={service.title}
                shortDesc={service.shortDesc}
                index={i}
              />
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/servizi"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-sm text-white transition-all duration-300 hover:-translate-y-0.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 shadow-lg shadow-secondary/20 hover:shadow-secondary/40"
              style={{ background: "linear-gradient(135deg, #014375, #1E99EE)" }}
            >
              Vedi tutti i servizi
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>


      {/* "Perché scegliere noi" Section */}
      <section className="py-20 md:py-28 bg-[#0B1220] text-white overflow-hidden relative">

        {/* Background spotlight */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.06]"
            style={{ background: "radial-gradient(circle, #1E99EE 0%, transparent 70%)" }}
          />
          <div className="absolute left-0 bottom-0 w-[300px] h-[300px] rounded-full opacity-[0.04]"
            style={{ background: "radial-gradient(circle, #014375 0%, transparent 70%)" }}
          />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

            {/* LEFT: Heading + 3 Glass Cards */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
                Perché scegliere{" "}
                <span style={{
                  background: "linear-gradient(100deg, #1E99EE 0%, #91bfdf 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}>
                  Prime Multiservice
                </span>?
              </h2>
              <p className="text-zinc-400 text-lg mb-10 leading-relaxed max-w-lg">
                Non siamo solo fornitori di servizi, ma partner veri per le tue esigenze. Il nostro approccio si basa su tre pilastri fondamentali.
              </p>

              <div className="space-y-4">
                {[
                  {
                    title: "Personale Qualificato",
                    desc: "Selezioniamo e formiamo rigorosamente ogni operatore che lavora con noi.",
                    icon: Shield,
                    delay: 0.1
                  },
                  {
                    title: "Intervento Rapido",
                    desc: "Garantiamo tempi di risposta tra i più rapidi del settore, su tutto il territorio.",
                    icon: Clock,
                    delay: 0.2
                  },
                  {
                    title: "Soddisfazione Garantita",
                    desc: "Monitoriamo costantemente la qualità e siamo sempre disponibili per te.",
                    icon: ThumbsUp,
                    delay: 0.3
                  },
                  {
                    title: "Assistenza Post-Vendita Dedicata",
                    desc: "Ti accompagniamo anche dopo l’attivazione del contratto, gestendo pratiche, verifiche e rapporti con i fornitori. Un unico referente, supporto rapido e soluzioni concrete nel tempo.",
                    icon: Phone,
                    delay: 0.4
                  },
                ].map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: feature.delay }}
                    whileHover={{ y: -4 }}
                    className="group flex gap-5 p-5 rounded-xl border border-white/8 bg-white/5 hover:bg-white/8 hover:border-white/16 hover:shadow-[0_8px_32px_-8px_rgba(30, 153, 238, 0.20)] transition-all duration-300 cursor-default"
                  >
                    {/* Icon */}
                    <div
                      className="mt-0.5 w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:shadow-[0_4px_20px_-4px_rgba(30, 153, 238, 0.5)]"
                      style={{ background: "linear-gradient(135deg, #014375 0%, #1E99EE 100%)" }}
                    >
                      <feature.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold mb-1 text-white">{feature.title}</h3>
                      <p className="text-zinc-400 text-sm leading-relaxed">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* RIGHT: Stats Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative"
            >
              {/* Glow behind the box */}
              <div className="absolute inset-0 blur-[60px] rounded-3xl opacity-20 pointer-events-none"
                style={{ background: "linear-gradient(135deg, #014375, #1E99EE)" }}
              />

              <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 md:p-10">

                {/* Primary stat */}
                <div className="mb-8 pb-8 border-b border-white/8">
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    <div className="flex items-end gap-2 mb-2">
                      <span className="text-6xl font-extrabold text-white leading-none">+500</span>
                    </div>
                    <p className="text-zinc-400 text-base leading-relaxed">Clienti soddisfatti in tutta Italia, tra privati e aziende.</p>
                  </motion.div>
                </div>

                {/* Secondary stats grid */}
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { number: "10+", label: "Anni di esperienza nel settore" },
                    { number: "98%", label: "Tasso di soddisfazione clienti" },
                    { number: "9", label: "Servizi a catalogo disponibili" },
                    { number: "24h", label: "Supporto e assistenza clienti" },
                  ].map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.35 + i * 0.08 }}
                      className="group"
                    >
                      <div className="text-3xl font-extrabold text-white mb-1 group-hover:text-secondary transition-colors duration-300">
                        {stat.number}
                      </div>
                      <div className="text-zinc-400 text-xs leading-relaxed">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Bottom CTA strip */}
                <div className="mt-8 pt-6 border-t border-white/8 flex items-center justify-between gap-4">
                  <p className="text-sm text-zinc-400">Pronto a scoprire di più?</p>
                  <Button asChild variant="secondary" size="sm" className="rounded-full px-5 shrink-0">
                    <Link href="/contatti">Contattaci ora</Link>
                  </Button>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>


      {/* "Come funziona" 3-step section */}
      <section className="py-20 md:py-28 bg-brand-bg">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-text mb-4">Come Funziona</h2>
            <p className="text-zinc-600 text-lg">Il nostro processo è semplice, trasparente ed efficace. Tre passi per risolvere ogni tua necessità.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-0.5 bg-zinc-200" />

            {[
              { step: "01", title: "Richiesta consulenza", desc: "Richiesta del servizio scelto e primo contatto conoscitivo." },
              { step: "02", title: "Contatto con cliente o partner", desc: "Analizziamo la richiesta e individuiamo la soluzione più adatta." },
              { step: "03", title: "Preventivo", desc: "Proposta chiara, trasparente e personalizzata." },
              { step: "04", title: "Assistenza post contratto", desc: "Restiamo al tuo fianco anche dopo l’attivazione, per ogni necessità." }
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="w-24 h-24 rounded-full bg-white border-4 border-brand-bg shadow-lg flex items-center justify-center text-2xl font-bold text-primary mb-6 relative z-10">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-brand-text mb-3">{step.title}</h3>
                <p className="text-zinc-600">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 md:py-32 bg-zinc-50 border-t border-zinc-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-text mb-4">Richiedi un contatto</h2>
            <p className="text-zinc-600 text-lg">Ti ricontattiamo in breve tempo.</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 relative overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1000px] h-[500px] bg-secondary opacity-50 blur-[120px] rounded-full" />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Pronto a migliorare la qualità dei tuoi spazi?
            </h2>
            <p className="text-primary-foreground/80 text-white/80 text-lg md:text-xl mb-10">
              Contattaci oggi stesso per una consulenza gratuita. Il nostro team è pronto a rispondere a ogni tua domanda.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="xl" variant="secondary" className="w-full sm:w-auto rounded-full gap-2 text-white">
                <Link href="tel:0362287365">
                  <Phone className="w-5 h-5" />
                  <span>Chiama Ora (0362 287365)</span>
                </Link>
              </Button>
              <Button asChild size="xl" className="w-full sm:w-auto rounded-full bg-white text-primary font-bold hover:bg-zinc-100">
                <Link href="/contatti?reason=preventivo#form-section">Richiedi Preventivo</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
