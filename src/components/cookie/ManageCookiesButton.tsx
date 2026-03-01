"use client"

import { useCookie } from "@/components/cookie/CookieContext"

export function ManageCookiesButton() {
    const { openPrefsModal } = useCookie()
    return (
        <button
            onClick={openPrefsModal}
            className="text-secondary hover:underline font-semibold text-sm"
        >
            Gestisci preferenze cookie
        </button>
    )
}
