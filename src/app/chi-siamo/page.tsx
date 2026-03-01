import type { Metadata } from "next"
import { ChiSiamoClient } from "./ChiSiamoClient"

export const metadata: Metadata = {
    title: "Chi Siamo | Prime Multiservice",
    description: "Un unico partner per gestire energia, telefonia, consulenza legale, CAF e molto altro in Italia.",
}

export default function ChiSiamoPage() {
    return <ChiSiamoClient />
}
