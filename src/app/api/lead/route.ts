import { NextRequest, NextResponse } from "next/server"

const WEBAPP_URL = process.env.GOOGLE_APPS_SCRIPT_URL ?? ""

export async function POST(req: NextRequest) {
    if (!WEBAPP_URL) {
        return NextResponse.json(
            { ok: false, error: "GOOGLE_APPS_SCRIPT_URL non configurata." },
            { status: 500 }
        )
    }

    let payload: any
    try {
        payload = await req.json()
    } catch {
        return NextResponse.json(
            { ok: false, error: "Payload non valido. Impossibile leggere il JSON." },
            { status: 400 }
        )
    }

    // Valida campi obbligatori
    const { type, services, phone, email, message, privacyAccepted } = payload
    if (!type || !phone || !email || !message || privacyAccepted === undefined) {
        return NextResponse.json(
            { ok: false, error: "Campi obbligatori mancanti (type, phone, email, message, privacyAccepted)." },
            { status: 400 }
        )
    }

    if (!Array.isArray(services) || services.length === 0) {
        return NextResponse.json(
            { ok: false, error: "Devi selezionare almeno un servizio (services deve essere un array con almeno 1 elemento)." },
            { status: 400 }
        )
    }

    try {
        const gasResponse = await fetch(WEBAPP_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
            // Google's Apps Script redirect — follow it
            redirect: "follow",
        })

        const status = gasResponse.status
        const text = await gasResponse.text()

        console.log(`[api/lead] GAS Status: ${status}`);
        console.log(`[api/lead] GAS Response Text: ${text}`);

        const lowerText = text.toLowerCase()

        // Check for known Google Script permission errors
        if (
            lowerText.includes("authorization required") ||
            lowerText.includes("access denied") ||
            lowerText.includes("service invoked too many times") ||
            lowerText.includes("script function not found")
        ) {
            return NextResponse.json(
                { ok: false, error: "Errore di permessi/limiti su Google Apps Script. Controlla che le funzioni siano accessibili a 'Anyone' e senza restrizioni." },
                { status: 502 }
            )
        }

        if (!gasResponse.ok) {
            return NextResponse.json(
                { ok: false, error: `Errore dal server: ${status} - ${text.substring(0, 150)}...` },
                { status: gasResponse.status }
            )
        }

        return NextResponse.json({ ok: true })
    } catch (err) {
        console.error("[api/lead] error:", err)
        return NextResponse.json(
            {
                ok: false,
                error: err instanceof Error ? err.message : "Errore durante l'inoltro.",
            },
            { status: 502 }
        )
    }
}
