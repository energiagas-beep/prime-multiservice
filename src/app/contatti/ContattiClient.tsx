"use client"

import { motion } from "framer-motion"
import { Building2, Mail, MapPin, Phone, MessageSquare, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { ContactForm } from "@/components/forms/ContactForm"
import Link from "next/link"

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

export function ContattiClient() {
    return (
        <main className="flex flex-col min-h-screen">
            {/* 1) Hero Section */}
            <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-brand-bg">
                {/* Abstract gradients */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/40 to-transparent pointer-events-none" />
                <motion.div
                    className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none"
                    animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(30, 153, 238, 0.06)_0%,transparent_60%)] pointer-events-none z-0" />

                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                    <motion.div
                        initial="initial"
                        animate="animate"
                        variants={staggerContainer}
                        className="max-w-3xl mx-auto"
                    >
                        <motion.span variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white text-secondary text-xs font-bold mb-6 shadow-sm border border-secondary/20 uppercase tracking-widest">
                            <MessageSquare className="w-3.5 h-3.5" /> Contatti
                        </motion.span>

                        <motion.h1 variants={fadeIn} className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight text-[#0B1220] leading-[1.05] mb-6">
                            Parliamone.<br />
                            <span className="text-secondary">Siamo qui per te.</span>
                        </motion.h1>

                        <motion.p variants={fadeIn} className="text-lg md:text-xl text-zinc-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                            Raccontaci cosa ti serve: ti ricontattiamo in tempi rapidi con una soluzione su misura.
                        </motion.p>

                        <motion.div variants={fadeIn} className="flex flex-col sm:flex-row justify-center gap-4">
                            <Button asChild size="xl" className="rounded-full shadow-lg shadow-primary/20 hover:-translate-y-1 transition-transform cursor-pointer">
                                <a href="#form-section">
                                    Invia richiesta
                                </a>
                            </Button>
                            <Button asChild variant="secondaryOutline" size="xl" className="rounded-full bg-white hover:-translate-y-1 shadow-sm transition-transform cursor-pointer">
                                <a href="tel:0362287365">
                                    <Phone className="w-4 h-4 mr-2" />
                                    Chiama ora
                                </a>
                            </Button>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* 2) Contact Cards */}
            <section className="py-20 bg-white relative -mt-10 z-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Card 1: Phone */}
                        <motion.a
                            href="tel:0362287365"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300 group flex flex-col items-center text-center cursor-pointer relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-bg rounded-bl-full -z-10 group-hover:bg-[var(--color-secondary-hover)]/5 transition-colors duration-500"></div>
                            <div className="w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                                <Phone className="w-6 h-6 text-secondary" />
                            </div>
                            <h3 className="font-bold text-xl text-brand-text mb-2">Telefono</h3>
                            <p className="text-zinc-500 font-medium">0362 287365</p>
                            <span className="text-xs text-secondary font-semibold mt-4 opacity-0 group-hover:opacity-100 transition-opacity">Chiama ora &rarr;</span>
                        </motion.a>

                        {/* Card 2: Email */}
                        <motion.a
                            href="mailto:info@primemultiservice.it"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300 group flex flex-col items-center text-center cursor-pointer relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-bg rounded-bl-full -z-10 group-hover:bg-[var(--color-secondary-hover)]/5 transition-colors duration-500"></div>
                            <div className="w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                                <Mail className="w-6 h-6 text-secondary" />
                            </div>
                            <h3 className="font-bold text-xl text-brand-text mb-2">Email</h3>
                            <p className="text-zinc-500 font-medium">info@primemultiservice.it</p>
                            <span className="text-xs text-secondary font-semibold mt-4 opacity-0 group-hover:opacity-100 transition-opacity">Scrivici &rarr;</span>
                        </motion.a>

                        {/* Card 3: Location */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group flex flex-col items-center text-center relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-bg rounded-bl-full -z-10 group-hover:bg-[var(--color-secondary-hover)]/5 transition-colors duration-500"></div>
                            <div className="w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center mb-5">
                                <MapPin className="w-6 h-6 text-secondary" />
                            </div>
                            <h3 className="font-bold text-xl text-brand-text mb-2">Sede & Orari</h3>
                            <p className="text-zinc-500 font-medium">Via Giuseppe Garibaldi 30, Nova Milanese 20834</p>
                            <p className="text-zinc-400 text-sm mt-1">Lun–Ven: 10:00–13:00 / 15:00–18:00</p>
                            <p className="text-zinc-400 text-sm">Sab: 10:00–13:00</p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 3) Map Placeholder / Cover Block */}
            <section className="py-10 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="w-full bg-brand-bg rounded-3xl overflow-hidden relative border border-zinc-200 shadow-sm"
                    >
                        {/* Map graphic placeholder */}
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxyZWN0IHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgZmlsbD0ibm9uZSIvPgo8Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxIiBmaWxsPSJyZ2JhKDExLCA2MCwgOTMsIDAuMSkiLz4KPC9zdmc+')] opacity-50" />

                        <div className="relative z-10 p-12 md:p-20 text-center flex flex-col items-center bg-gradient-to-t from-brand-bg/90 to-transparent">
                            <div className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center mb-6">
                                <Building2 className="w-8 h-8 text-primary" />
                            </div>
                            <h2 className="text-2xl md:text-3xl font-extrabold text-brand-text mb-4">Mappa / Area di copertura</h2>
                            <p className="text-zinc-600 text-lg max-w-xl mb-8">
                                Operiamo su tutto il territorio nazionale attraverso il nostro network di consulenti specializzati.
                                Contattaci per disponibilità e tempi d&apos;intervento nella tua zona.
                            </p>
                            <Button asChild variant="default" className="rounded-full shadow-md hover:-translate-y-0.5 transition-transform cursor-pointer" style={{ background: "linear-gradient(135deg, #014375, #1E99EE)" }}>
                                <a href="#form-section">
                                    Richiedi disponibilità territoriale
                                </a>
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* 4) Contact Form Section */}
            <section id="form-section" className="py-24 bg-zinc-50 border-t border-zinc-100">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-brand-text mb-4">Qual è la tua esigenza?</h2>
                        <p className="text-zinc-500 text-lg">
                            Compila il modulo in tutti i suoi campi. Non condivideremo mai i tuoi dati con terzi o bot di telemarketing.
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        {/* The exact requested form */}
                        <ContactForm source="Contatti" />

                        <div className="mt-12 text-center">
                            <p className="text-zinc-500 mb-4">Sei ancora indeciso su quale servizio fa per te?</p>
                            <Button asChild variant="secondaryOutline" size="lg" className="rounded-full bg-white transition-all shadow-sm">
                                <Link href="/servizi">
                                    Vedi tutti i servizi <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}
