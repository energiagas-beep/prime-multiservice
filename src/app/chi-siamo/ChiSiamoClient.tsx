"use client"

import Link from "next/link"
import Image from "next/image"
import { motion, useInView } from "framer-motion"
import { ArrowRight, CheckCircle2, Shield, Target, Users, LayoutGrid, Phone, Building2 } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { useEffect, useRef, useState } from "react"

// CountUp Component
function CountUp({ end, label, suffix = "" }: { end: number, label: string, suffix?: string }) {
    const [count, setCount] = useState(0)
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })

    useEffect(() => {
        if (isInView) {
            let start = 0;
            const duration = 2000;
            const increment = end / (duration / 16);
            const timer = setInterval(() => {
                start += increment;
                if (start >= end) {
                    clearInterval(timer);
                    setCount(end);
                } else {
                    setCount(Math.ceil(start));
                }
            }, 16);
            return () => clearInterval(timer);
        }
    }, [end, isInView]);

    return (
        <div ref={ref} className="text-center group">
            <div className="text-4xl md:text-5xl font-extrabold text-white mb-2 group-hover:text-[var(--color-secondary-hover)] transition-colors duration-300">
                {count}{suffix}
            </div>
            <div className="text-zinc-400 text-sm leading-relaxed uppercase tracking-wider font-semibold">
                {label}
            </div>
        </div>
    )
}

const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
}

const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.1
        }
    }
}

export function ChiSiamoClient() {
    return (
        <main className="flex flex-col min-h-screen">
            {/* 1) Hero Section (Split Layout) */}
            <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-brand-bg">
                {/* Global Background Blobs */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/60 to-transparent pointer-events-none" />
                <motion.div
                    className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none"
                    animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Radial light specifically behind the text */}
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(30, 153, 238, 0.06)_0%,transparent_60%)] pointer-events-none z-0" />

                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12">
                        {/* Left: SVG Logo in Soft Container */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="w-full lg:w-5/12 flex justify-center lg:justify-end"
                        >
                            <div className="relative w-[220px] md:w-[280px] lg:w-[300px] aspect-square bg-white rounded-[2rem] p-6 md:p-8 shadow-[0_12px_40px_-12px_rgba(30, 153, 238, 0.15)] border border-white/60 flex items-center justify-center group overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-tr from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                                <div className="relative w-3/4 h-3/4 drop-shadow-sm transition-transform duration-700 group-hover:scale-105">
                                    <Image
                                        src="/logo.svg"
                                        alt="Prime Multiservice Logo"
                                        fill
                                        className="object-contain"
                                        priority
                                    />
                                </div>
                            </div>
                        </motion.div>

                        {/* Right: Content */}
                        <motion.div
                            className="w-full lg:w-7/12 relative z-10"
                            initial="initial"
                            animate="animate"
                            variants={staggerContainer}
                        >
                            <motion.span variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white text-secondary text-xs font-bold mb-4 shadow-sm border border-secondary/20 uppercase tracking-widest">
                                <Building2 className="w-3.5 h-3.5" /> Chi Siamo
                            </motion.span>

                            <motion.h1 variants={fadeIn} className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#0B1220] leading-[1.05] mb-5">
                                Un unico partner.<br />
                                <span className="text-secondary">Tante soluzioni.</span>
                            </motion.h1>

                            <motion.p variants={fadeIn} className="text-xl md:text-2xl text-zinc-700 mb-6 max-w-2xl leading-relaxed font-medium">
                                Siamo un team di specialisti che offre consulenza a 360° per privati e aziende, affiancando ogni cliente nella gestione dei servizi e nello sviluppo di nuove opportunità. Costruiamo connessioni strategiche e selezioniamo i migliori partner B2B per fare impresa con valore e visione.
                            </motion.p>

                            <motion.ul variants={fadeIn} className="space-y-3 mb-8">
                                {[
                                    "Consulenza personalizzata garantita",
                                    "Analisi indipendente delle offerte",
                                    "Supporto diretto post-attivazione"
                                ].map((bullet, i) => (
                                    <li key={i} className="flex items-center gap-3 text-zinc-700 font-semibold text-lg">
                                        <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                                            <CheckCircle2 className="w-4 h-4 text-secondary" />
                                        </div>
                                        {bullet}
                                    </li>
                                ))}
                            </motion.ul>

                            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
                                <Button asChild size="xl" className="rounded-full gap-2 shadow-md shadow-primary/20 hover:-translate-y-1 transition-transform">
                                    <Link href="/servizi">
                                        Scopri i nostri servizi
                                        <ArrowRight className="w-5 h-5" />
                                    </Link>
                                </Button>
                                <Button asChild variant="secondaryOutline" size="xl" className="rounded-full bg-white hover:-translate-y-1 shadow-sm transition-transform">
                                    <Link href="/contatti">
                                        Contattaci
                                    </Link>
                                </Button>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 2) La nostra visione */}
            <section className="py-20 md:py-28 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="max-w-3xl mx-auto text-center"
                    >
                        <h2 className="text-sm font-bold text-secondary uppercase tracking-widest mb-4">La nostra visione</h2>
                        <h3 className="text-3xl md:text-4xl font-extrabold text-brand-text leading-tight mb-8">
                            Un modello integrato per ottimizzare risorse e tempi
                        </h3>
                        <p className="text-xl text-zinc-500 leading-relaxed font-light">
                            In un mercato frammentato e complesso, <strong className="font-semibold text-zinc-800">Prime Multiservice</strong> nasce con l&apos;obiettivo di centralizzare le forniture essenziali. Vogliamo liberare il cliente dallo stress della ricerca e della gestione, garantendo trasparenza, convenienza e un interlocutore sempre accessibile.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* 3) Cosa ci distingue */}
            <section className="py-20 md:py-32 bg-zinc-50 border-y border-zinc-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px] opacity-30" />

                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-brand-text mb-4">Cosa ci distingue</h2>
                        <p className="text-zinc-500 text-lg">Il nostro approccio si fonda su tre pilastri inviolabili per garantire l&apos;eccellenza.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: Shield,
                                title: "Affidabilità",
                                desc: "Selezione rigorosa dei partner e delle offerte commerciali. Proposte trasparenti senza sorprese o costi nascosti in bolletta."
                            },
                            {
                                icon: Target,
                                title: "Competenza",
                                desc: "Personale altamente qualificato per ogni singola area (energia, legale, telco). Non generalisti, ma veri specialisti di settore."
                            },
                            {
                                icon: Users,
                                title: "Centralità del cliente",
                                desc: "Non automatizziamo le relazioni. Ti garantiamo sempre un consulente fisico o telefonico diretto, pronto a risolvere problemi."
                            }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: i * 0.15 }}
                                className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-bg rounded-bl-full -z-10 group-hover:bg-[var(--color-secondary-hover)]/5 transition-colors duration-500"></div>
                                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6" style={{ background: "linear-gradient(135deg, #014375, #1E99EE)" }}>
                                    <item.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-brand-text mb-3">{item.title}</h3>
                                <p className="text-zinc-500 leading-relaxed text-sm">
                                    {item.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4) Numbers Section */}
            <section className="py-24 bg-[#0B1220] relative overflow-hidden">
                {/* Decorative gradients */}
                <div className="absolute inset-0">
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-secondary/20 blur-[120px] rounded-full" />
                </div>

                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
                        <CountUp end={500} label="Clienti seguiti" suffix="+" />
                        <CountUp end={10} label="Anni di esperienza" suffix="+" />
                        <CountUp end={9} label="Aree di servizio" />
                        <CountUp end={98} label="Soddisfazione" suffix="%" />
                    </div>
                </div>
            </section>

            {/* 5) Final CTA */}
            <section className="py-20 md:py-28 bg-white border-b border-zinc-100">
                <div className="container mx-auto px-4 md:px-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="max-w-4xl mx-auto bg-brand-bg rounded-[2rem] p-10 md:p-16 text-center shadow-sm relative overflow-hidden"
                    >
                        {/* Background pattern inside CTA */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#014375] via-[#1E99EE] to-[#014375]" />
                        <LayoutGrid className="absolute -bottom-10 -right-10 w-64 h-64 text-zinc-200/50 -rotate-12" />

                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-4xl font-extrabold text-brand-text mb-4">
                                Hai bisogno di un partner affidabile?
                            </h2>
                            <p className="text-xl text-zinc-500 mb-10 max-w-2xl mx-auto">
                                Semplifica la gestione aziendale o familiare con Prime Multiservice.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Button asChild size="xl" className="w-full sm:w-auto rounded-full gap-2 text-white shadow-lg hover:-translate-y-0.5" style={{ background: "linear-gradient(135deg, #014375, #1E99EE)" }}>
                                    <Link href="/contatti">
                                        <Phone className="w-5 h-5" />
                                        Contattaci ora
                                    </Link>
                                </Button>
                                <Button asChild variant="secondaryOutline" size="xl" className="w-full sm:w-auto rounded-full bg-white hover:-translate-y-1 shadow-sm transition-transform">
                                    <Link href="/servizi">
                                        Esplora i servizi
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </main>
    )
}
