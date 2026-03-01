"use client"

import { AnimatePresence, motion } from "framer-motion"
import { Cookie } from "lucide-react"
import { useCookie } from "./CookieContext"
import { CookiePreferencesModal } from "./CookiePreferencesModal"
import Link from "next/link"

export function CookieBanner() {
    const { bannerVisible, prefsModalOpen, acceptAll, rejectAll, openPrefsModal, closePrefsModal, savePreferences } = useCookie()

    return (
        <>
            <AnimatePresence>
                {bannerVisible && (
                    <motion.div
                        key="cookie-banner"
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-lg z-[9999]"
                        role="dialog"
                        aria-label="Preferenze cookie"
                    >
                        <div className="bg-[#0B1220] border border-white/10 rounded-2xl shadow-2xl p-6 text-white">
                            <div className="flex items-start gap-3 mb-4">
                                <Cookie className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                                <div>
                                    <p className="font-semibold text-sm mb-1">Questo sito usa cookie tecnici</p>
                                    <p className="text-zinc-400 text-xs leading-relaxed">
                                        Utilizziamo solo cookie necessari al funzionamento del sito. Cookie analitici e di marketing sono disattivati di default.
                                        Leggi la nostra{" "}
                                        <Link href="/cookie-policy" className="text-secondary hover:underline">Cookie Policy</Link>.
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                <button
                                    onClick={acceptAll}
                                    className="px-4 py-2 rounded-full bg-secondary text-white text-xs font-semibold hover:bg-[var(--color-secondary-hover)]/90 transition-colors"
                                >
                                    Accetta tutto
                                </button>
                                <button
                                    onClick={rejectAll}
                                    className="px-4 py-2 rounded-full bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition-colors"
                                >
                                    Rifiuta
                                </button>
                                <button
                                    onClick={openPrefsModal}
                                    className="px-4 py-2 rounded-full border border-white/20 text-zinc-300 text-xs font-semibold hover:border-white/40 hover:text-white transition-colors"
                                >
                                    Preferenze
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <CookiePreferencesModal
                isOpen={prefsModalOpen}
                onClose={closePrefsModal}
                onSave={savePreferences}
            />
        </>
    )
}
