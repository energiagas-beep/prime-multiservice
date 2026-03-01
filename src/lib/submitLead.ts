export interface LeadData {
    type: "privati" | "aziende"

    // Privati
    firstName?: string
    lastName?: string
    codiceFiscale?: string

    // Aziende
    ragioneSociale?: string
    partitaIva?: string
    sedeLegale?: string

    // Shared
    phone: string
    email: string
    message: string
    services: string[]
    privacyAccepted: boolean
    pagePath: string
    createdAt: string
    userAgent?: string
}

export async function submitLead(data: LeadData): Promise<{ success: boolean; error?: string }> {
    try {
        const response = await fetch("/api/lead", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        })

        const json = await response.json()

        if (!response.ok || !json.success) {
            throw new Error(json.error ?? `HTTP ${response.status}`)
        }

        return { success: true }
    } catch (error) {
        console.error("Error submitting lead:", error)
        return {
            success: false,
            error: error instanceof Error ? error.message : "Errore sconosciuto",
        }
    }
}
