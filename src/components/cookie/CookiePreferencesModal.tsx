"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { X } from "lucide-react"
import { CookiePreferences } from "./CookieContext"

interface Props {
    isOpen: boolean
    onClose: () => void
    onSave: (prefs: CookiePreferences) => void
}

export function CookiePreferencesModal({ isOpen, onClose, onSave }: Props) {
    const [analytics, setAnalytics] = useState(false)
    const [marketing, setMarketing] = useState(false)

    const handleSave = () => {
        onSave({ necessary: true, analytics, marketing })
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    key="cookie-modal-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-[10000] flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                    onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
                >
                    <motion.div
                        initial={{ scale: 0.96, opacity: 0, y: 16 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.96, opacity: 0, y: 16 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center transition-colors"
                            aria-label="Chiudi"
                        >
                            <X className="w-4 h-4 text-zinc-600" />
                        </button>

                        <h2 className="text-xl font-extrabold text-[#0B1220] mb-1">Preferenze cookie</h2>
                        <p className="text-zinc-500 text-sm mb-6 leading-relaxed">
                            Scegli quali cookie accettare. I cookie necessari sono sempre attivi e garantiscono il corretto funzionamento del sito.
                        </p>

                        <div className="space-y-4">
                            {/* Necessari */}
                            <div className="flex items-start justify-between gap-4 p-4 rounded-xl bg-zinc-50 border border-zinc-100">
                                <div>
                                    <p className="font-semibold text-sm text-[#0B1220]">Necessari</p>
                                    <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                                        Essenziali per il funzionamento del sito (es. preferenze cookie). Non richiedono consenso.
                                    </p>
                                </div>
                                <div className="shrink-0 mt-0.5">
                                    <span className="text-xs font-semibold text-secondary bg-secondary/10 px-2.5 py-1 rounded-full">Sempre attivi</span>
                                </div>
                            </div>

                            {/* Analitici */}
                            <div className="flex items-start justify-between gap-4 p-4 rounded-xl bg-zinc-50 border border-zinc-100">
                                <div>
                                    <p className="font-semibold text-sm text-[#0B1220]">Analitici</p>
                                    <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                                        Ci permettono di capire come viene usato il sito (es. Google Analytics). Attualmente non attivi.
                                    </p>
                                </div>
                                <button
                                    role="switch"
                                    aria-checked={analytics}
                                    onClick={() => setAnalytics(v => !v)}
                                    className={`shrink-0 mt-0.5 relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${analytics ? "bg-secondary" : "bg-zinc-300"}`}
                                >
                                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${analytics ? "translate-x-6" : "translate-x-1"}`} />
                                </button>
                            </div>

                            {/* Marketing */}
                            <div className="flex items-start justify-between gap-4 p-4 rounded-xl bg-zinc-50 border border-zinc-100">
                                <div>
                                    <p className="font-semibold text-sm text-[#0B1220]">Marketing</p>
                                    <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                                        Usati per mostrare pubblicità personalizzata (es. Meta Pixel). Attualmente non attivi.
                                    </p>
                                </div>
                                <button
                                    role="switch"
                                    aria-checked={marketing}
                                    onClick={() => setMarketing(v => !v)}
                                    className={`shrink-0 mt-0.5 relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${marketing ? "bg-secondary" : "bg-zinc-300"}`}
                                >
                                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${marketing ? "translate-x-6" : "translate-x-1"}`} />
                                </button>
                            </div>
                        </div>

                        <div className="flex gap-3 mt-6">
                            <button
                                onClick={handleSave}
                                className="flex-1 py-2.5 rounded-full font-semibold text-sm text-white transition-all"
                                style={{ background: "linear-gradient(135deg, #014375, #1E99EE)" }}
                            >
                                Salva preferenze
                            </button>
                            <button
                                onClick={() => onSave({ necessary: true, analytics: true, marketing: true })}
                                className="flex-1 py-2.5 rounded-full font-semibold text-sm bg-zinc-100 text-zinc-700 hover:bg-zinc-200 transition-colors"
                            >
                                Accetta tutto
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
