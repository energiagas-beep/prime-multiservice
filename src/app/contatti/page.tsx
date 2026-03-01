import type { Metadata } from "next"
import { ContattiClient } from "./ContattiClient"

export const metadata: Metadata = {
    title: "Contatti | Prime Multiservice",
    description: "Contatta Prime Multiservice per una consulenza su energia, telefonia, pratiche burocratiche e molto altro. Interveniamo su tutto il territorio.",
}

export default function ContattiPage() {
    return <ContattiClient />
}
