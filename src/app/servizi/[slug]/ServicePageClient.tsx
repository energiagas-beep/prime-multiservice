"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { getServiceBySlug } from "@/data/services"

export function ServicePageClient({
    slug,
    title,
    subtitle,
    longDesc
}: {
    slug: string
    title: string
    subtitle?: string
    longDesc: string
}) {
    const service = getServiceBySlug(slug)
    const Icon = service?.icon

    if (!Icon) return null

    return (
        <div className="max-w-3xl">
            {/* Icon + Title */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className="flex items-center gap-5 mb-6"
            >
                <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg shrink-0"
                    style={{ background: "linear-gradient(135deg, #014375, #1E99EE)" }}
                >
                    <Icon className="w-7 h-7 text-white" />
                </div>
                <div>
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#0B1220] leading-tight">
                        {title}
                    </h1>
                    {subtitle && (
                        <p className="text-secondary text-lg md:text-xl font-semibold mt-2">{subtitle}</p>
                    )}
                </div>
            </motion.div>

            <h2 className="text-2xl md:text-3xl font-extrabold text-brand-text mb-10 tracking-tight">
                Cosa offriamo
            </h2>

            {/* Long description */}
            <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="text-zinc-500 text-lg leading-relaxed mb-9 max-w-2xl"
            >
                {longDesc}
            </motion.p>

            {/* CTAs & Micro-bullets */}
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="flex flex-col items-start gap-4"
            >
                <div className="flex flex-wrap items-center gap-4">
                    <Link
                        href={`/contatti?service=${slug}`}
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm text-white transition-all duration-300 hover:-translate-y-0.5 group shadow-lg shadow-secondary/20 hover:shadow-secondary/40"
                        style={{ background: "linear-gradient(135deg, #014375, #1E99EE)" }}
                    >
                        Richiedi informazioni
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                    <Link
                        href="/servizi"
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm text-primary bg-white border border-zinc-200 transition-all duration-300 hover:bg-zinc-50 hover:border-zinc-300 hover:-translate-y-0.5"
                    >
                        Vedi tutti i servizi
                    </Link>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-2 text-xs font-medium text-zinc-500">
                    <div className="flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                        Preventivo gratuito
                    </div>
                    <div className="flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                        Consulenza dedicata
                    </div>
                    <div className="flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                        Risposta rapida
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
