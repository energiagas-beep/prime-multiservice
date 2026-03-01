"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { SERVICES } from "@/data/services"

interface ServiceCardProps {
    slug: string
    title: string
    shortDesc: string
    index?: number
}

export function ServiceCard({ slug, title, shortDesc, index = 0 }: ServiceCardProps) {
    const service = SERVICES.find(s => s.slug === slug)
    const Icon = service?.icon || ArrowRight

    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            whileHover={{ y: -6 }}
            className="group flex flex-col p-8 rounded-2xl bg-brand-bg border border-zinc-100
                 hover:border-secondary/30 hover:shadow-[0_12px_40px_-12px_rgba(30, 153, 238, 0.22)]
                 transition-all duration-300"
        >
            {/* Icon container — gradient on hover via Tailwind group */}
            <div className="w-14 h-14 rounded-xl mb-5 shadow-sm flex items-center justify-center
                      bg-white text-primary
                      group-hover:[background:linear-gradient(135deg,#014375,#1E99EE)]
                      group-hover:text-white
                      group-hover:shadow-[0_4px_20px_-4px_rgba(30, 153, 238, 0.40)]
                      transition-all duration-300">
                <Icon className="w-6 h-6" />
            </div>

            <h3 className="text-lg font-bold text-brand-text mb-2">{title}</h3>

            <p className="text-zinc-500 text-sm leading-relaxed line-clamp-2 mb-6 flex-1">
                {shortDesc}
            </p>

            <Link
                href={`/servizi/${slug}`}
                className="inline-flex items-center gap-1.5 text-secondary text-sm font-semibold
                   hover:text-primary transition-colors duration-200 group/link mt-auto"
                aria-label={`Scopri ${title}`}
            >
                <span>Scopri di più</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" />
            </Link>
        </motion.div>
    )
}
