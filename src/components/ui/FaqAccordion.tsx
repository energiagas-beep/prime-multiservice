"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"
import type { ServiceFaq } from "@/data/services"

interface FaqAccordionProps {
    faqs: ServiceFaq[]
}

export function FaqAccordion({ faqs }: FaqAccordionProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(null)

    return (
        <div className="space-y-3">
            {faqs.map((faq, i) => {
                const isOpen = openIndex === i
                return (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: i * 0.07 }}
                        className={`rounded-xl border transition-colors duration-200 ${isOpen
                                ? "border-secondary/30 bg-brand-bg"
                                : "border-zinc-100 bg-white hover:border-secondary/20"
                            }`}
                    >
                        <button
                            type="button"
                            onClick={() => setOpenIndex(isOpen ? null : i)}
                            className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
                            aria-expanded={isOpen}
                        >
                            <span className="font-semibold text-brand-text text-sm md:text-base">{faq.question}</span>
                            <ChevronDown
                                className={`w-4 h-4 text-secondary shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                                    }`}
                            />
                        </button>
                        <AnimatePresence initial={false}>
                            {isOpen && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.25, ease: "easeInOut" }}
                                    className="overflow-hidden"
                                >
                                    <p className="px-6 pb-5 text-zinc-600 text-sm leading-relaxed">{faq.answer}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                )
            })}
        </div>
    )
}
