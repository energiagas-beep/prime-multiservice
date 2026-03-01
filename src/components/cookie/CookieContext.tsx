"use client"

import { createContext, useContext, useState, ReactNode } from "react"

export interface CookiePreferences {
    necessary: boolean
    analytics: boolean
    marketing: boolean
}

interface CookieContextValue {
    preferences: CookiePreferences | null
    bannerVisible: boolean
    prefsModalOpen: boolean
    acceptAll: () => void
    rejectAll: () => void
    savePreferences: (prefs: CookiePreferences) => void
    openPrefsModal: () => void
    closePrefsModal: () => void
}

const CookieContext = createContext<CookieContextValue | null>(null)

const STORAGE_KEY = "pm_cookie_prefs"

function readStoredPrefs(): { prefs: CookiePreferences | null; showBanner: boolean } {
    if (typeof window === "undefined") return { prefs: null, showBanner: false }
    try {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored) {
            return { prefs: JSON.parse(stored) as CookiePreferences, showBanner: false }
        }
    } catch { /* ignore */ }
    return { prefs: null, showBanner: true }
}

export function CookieProvider({ children }: { children: ReactNode }) {
    const [preferences, setPreferences] = useState<CookiePreferences | null>(
        () => readStoredPrefs().prefs
    )
    const [bannerVisible, setBannerVisible] = useState<boolean>(
        () => readStoredPrefs().showBanner
    )
    const [prefsModalOpen, setPrefsModalOpen] = useState(false)

    const save = (prefs: CookiePreferences) => {
        setPreferences(prefs)
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs)) } catch { /* ignore */ }
        setBannerVisible(false)
        setPrefsModalOpen(false)
    }

    const acceptAll = () => save({ necessary: true, analytics: true, marketing: true })
    const rejectAll = () => save({ necessary: true, analytics: false, marketing: false })
    const savePreferences = (prefs: CookiePreferences) => save(prefs)
    const openPrefsModal = () => setPrefsModalOpen(true)
    const closePrefsModal = () => setPrefsModalOpen(false)

    return (
        <CookieContext.Provider value={{ preferences, bannerVisible, prefsModalOpen, acceptAll, rejectAll, savePreferences, openPrefsModal, closePrefsModal }}>
            {children}
        </CookieContext.Provider>
    )
}

export function useCookie() {
    const ctx = useContext(CookieContext)
    if (!ctx) throw new Error("useCookie must be used within CookieProvider")
    return ctx
}
